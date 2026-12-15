import type { WorldIntent, WorldPort, WorldReceipt, WorldView } from './world-types';
import { WorldHttpError } from './world-http';

export interface WorldJournal {
  load():WorldIntent|null;
  save(command:WorldIntent|null):void;
}

/** Only the identity of the player request is kept locally. No world state or credentials. */
export function browserJournal(storage:Storage, scope:string):WorldJournal {
  const key = 'tide:pending:1:' + scope;
  return {
    load() {
      const raw = storage.getItem(key);
      if (raw == null) return null;
      let c;
      try { c = JSON.parse(raw); } catch { throw Error('invalid_journal'); }
      if (typeof c?.id !== 'string' || typeof c.type !== 'string' || !c.payload ||
          typeof c.payload !== 'object' || Array.isArray(c.payload)) throw Error('invalid_journal');
      return c as WorldIntent;
    },
    save(c) {
      if (c) storage.setItem(key, JSON.stringify(c));
      else storage.removeItem(key);
    },
  };
}

export type Settlement = {type:string; receipt:WorldReceipt; view:WorldView; success:boolean};

// Local games may be hosted over LAN HTTP. randomUUID is secure-context
// only, whereas getRandomValues is also available on these origins.
function commandId() {
  const rng = globalThis.crypto;
  if (typeof rng?.randomUUID === 'function') return 'tide-' + rng.randomUUID();
  if (typeof rng?.getRandomValues !== 'function') throw Error('random_unavailable');
  const bytes = rng.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, b => b.toString(16).padStart(2,'0')).join('');
  return 'tide-' + [hex.slice(0,8),hex.slice(8,12),hex.slice(12,16),hex.slice(16,20),hex.slice(20)].join('-');
}

/** Serialize commands, retain unresolved requests, and project only committed state.
 * Supply a separate journal for each backend, world and player. */
export class WorldSession {
  private pending:WorldIntent|null;
  private busy = false;
  private missing = false;
  private last?:WorldView;
  constructor(private port:WorldPort, private journal?:WorldJournal, private intervalMs = 400) {
    this.pending = journal?.load() ?? null;
  }
  get unresolved() { return this.pending?.id; }
  get canDismiss() { return !this.busy && this.missing && !!this.pending; }
  get sending() { return this.busy; }
  get current() { return this.last; }
  async refresh():Promise<WorldView> {
    const next = await this.port.read();
    if (this.last) {
      if (this.last.worldId !== next.worldId || this.last.player.id !== next.player.id)
        throw Error('world_identity_changed');
      if (next.revision < this.last.revision) return this.last;
    }
    this.last = next;
    return next;
  }
  private remember(input:WorldIntent|null) {
    this.journal?.save(input);
    this.pending = input;
    this.missing = false;
  }
  async act(type:string, payload:Record<string,unknown> = {}):Promise<Settlement> {
    if (this.busy || this.pending) throw Error('pending_command');
    const id = commandId();
    this.remember({id, type, payload:structuredClone(payload)});
    return this.resolve(true);
  }
  /** Recovery is read-only. A 404 could mean an old receipt was evicted. */
  async resume():Promise<Settlement> {
    if (this.busy || !this.pending) throw Error(this.busy ? 'pending_command' : 'no_command');
    return this.resolve(false);
  }
  /** Explicit local acknowledgement after the player checks the refreshed world.
   * Never cancel, repeat or infer the result of the original operation. */
  dismissMissing(id:string) {
    if (!this.canDismiss || id !== this.pending?.id) throw Error('pending_command');
    this.remember(null);
  }
  private async resolve(first:boolean):Promise<Settlement> {
    const cmd = this.pending!;
    this.busy = true;
    this.missing = false;
    try {
      let r:WorldReceipt;
      try {
        r = first ? await this.port.submit(cmd) : await this.port.receipt(cmd.id);
      } catch(e) {
        if (!first && e instanceof WorldHttpError &&
          ((e.status === 404 && e.code === 'command_not_found') ||
           (e.status === 410 && e.code === 'expired_receipt'))) {
          await this.refresh();
          this.missing = true;
        }
        if(first && e instanceof WorldHttpError &&
          ([400,401,403,404,413,422,429].includes(e.status) ||
           (e.status===409 && e.code==='world_revision_changed')))
          this.remember(null);
        throw e;
      }
      const until = Date.now() + 15000;
      for (;;) {
        if (!r || r.id !== cmd.id) throw Error('receipt_mismatch');
        if (r.status === 'applied') break;
        if (r.status !== 'pending' || r.result !== null) throw Error('invalid_receipt');
        if (Date.now() >= until) throw Error('awaiting_receipt');
        await new Promise(done=>setTimeout(done,this.intervalMs));
        r = await this.port.receipt(cmd.id);
      }
      if (!r.result || !['completed','rejected','accepted'].includes(r.result.status) ||
        !r.result.outcome || r.result.outcome.commandId!==cmd.id ||
        r.result.outcome.ok!==(r.result.status!=='rejected') ||
        r.result.outcome.completed!==(r.result.status!=='accepted')) throw Error('invalid_receipt');
      const view = await this.refresh();
      this.remember(null);
      return {type:cmd.type,receipt:r,view, success:r.result.status==='completed' && r.result.outcome.ok===true
        && r.result.outcome.completed===true};
    } finally { this.busy = false; }
  }
}
