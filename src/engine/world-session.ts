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

/** Serialize commands, retain unresolved requests, and project only committed state.
 * Supply a separate journal for each backend, world and player. */
export class WorldSession {
  private pending:WorldIntent|null;
  private busy = false;
  private last?:WorldView;
  constructor(private port:WorldPort, private journal?:WorldJournal, private intervalMs = 400) {
    this.pending = journal?.load() ?? null;
  }
  get unresolved() { return this.pending?.id; }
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
  }
  async act(type:string, payload:Record<string,unknown> = {}):Promise<Settlement> {
    if (this.busy || this.pending) throw Error('pending_command');
    const id = 'tide-' + crypto.randomUUID();
    this.remember({id, type, payload:structuredClone(payload)});
    return this.resolve(true);
  }
  /** Explicit recovery only. If the server confirms no such command, retry the exact same input. */
  async resume():Promise<Settlement> {
    if (this.busy || !this.pending) throw Error(this.busy ? 'pending_command' : 'no_command');
    return this.resolve(false);
  }
  private async resolve(first:boolean):Promise<Settlement> {
    const cmd = this.pending!;
    this.busy = true;
    try {
      let r:WorldReceipt;
      let submitting = first;
      try {
        if(first) r = await this.port.submit(cmd);
        else {
          try { r = await this.port.receipt(cmd.id); }
          catch (e) {
            if (!(e instanceof WorldHttpError && e.status===404 && e.code==='command_not_found')) throw e;
            submitting = true;
            r = await this.port.submit(cmd);
          }
        }
      } catch(e) {
        // A retry after a confirmed 404 may also be definitively refused.
        if(submitting && e instanceof WorldHttpError &&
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
