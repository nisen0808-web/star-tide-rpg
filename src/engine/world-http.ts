import type { WorldIntent, WorldPort, WorldReceipt, WorldView } from './world-types';

export interface DurableWorldOptions {
  /** Absolute service URL or same-origin reverse proxy prefix, e.g. https://game.example/api */
  baseUrl: string;
  worldId: string;
  playerId: string;
  token: string;
  timeoutMs?: number;
  fetch?: typeof fetch;
}

/** No request URL, headers or response body in exceptions. Status 0 means no reliable HTTP result. */
export class WorldHttpError extends Error {
  constructor(readonly code: string, readonly status = 0, readonly retryAfterMs = 0) {
    super(code);
    this.name = 'WorldHttpError';
  }
}

const isRecord = (x: unknown): x is Record<string, unknown> =>
  typeof x === 'object' && x !== null && !Array.isArray(x);
const counter = (x: unknown) => typeof x === 'number' && Number.isSafeInteger(x) && x >= 0;
type Row = Record<string, unknown>;
const named = (x: Row) => typeof x.id === 'string' && (x.name === null || typeof x.name === 'string');
const rows = (a: unknown, check: (row: Row) => boolean) =>
  Array.isArray(a) && a.every(row => isRecord(row) && check(row));
const numbers = (x: unknown) => isRecord(x) && Object.values(x).every(Number.isFinite);
const goods = (x: Row) => typeof x.definitionId === 'string' && counter(x.quantity) &&
  [x.name, x.type, x.slot].every(v => v === null || typeof v === 'string') && numbers(x.stats) && numbers(x.effects);

function isView(data: Row): data is Row & WorldView {
  const { player, character: c, location, inventory: inv, surroundings: near } = data;
  return typeof data.worldId === 'string' && counter(data.tick) && counter(data.revision) &&
    isRecord(player) && named(player) && typeof player.status === 'string' && typeof player.controlMode === 'string' &&
    (location === null || (isRecord(location) && named(location))) &&
    (c === null || (isRecord(c) && named(c) && typeof c.status === 'string' && numbers(c.stats) && numbers(c.resources) &&
      (c.actionState === null || (isRecord(c.actionState) && counter(c.actionState.experience) && Number.isSafeInteger(c.actionState.lastTick))))) &&
    isRecord(data.actionRules) && isRecord(inv) && isRecord(inv.equipment) &&
    Object.values(inv.equipment).every(id => typeof id === 'string') &&
    rows(inv.items, x => named(x) && goods(x) && typeof x.equipped === 'boolean') &&
    rows(inv.shops, x => named(x) && typeof x.locationId === 'string' && rows(x.stock, s => goods(s) && counter(s.price))) &&
    isRecord(near) && rows(near.neighbors, named) && rows(near.people, p => named(p) && typeof p.current === 'boolean') &&
    rows(near.organizations, o => named(o) && counter(o.memberCount)) &&
    rows(near.events, e => typeof e.id === 'string' && typeof e.type === 'string' &&
      (e.tick === null || counter(e.tick)) && rows(e.actors, named));
}

// Do not echo arbitrary error messages from a proxy or an incorrect endpoint.
const apiCodes = new Set([
  'auth_required', 'player_forbidden', 'command_forbidden', 'world_not_found', 'player_not_found',
  'command_not_found', 'expired_receipt', 'not_found', 'rate_limited', 'command_queue_full', 'player_queue_full',
  'world_revision_changed', 'command_id_conflict', 'invalid_command', 'command_id_required',
  'command_type_required', 'command_too_large', 'request_body_too_large', 'invalid_path',
  'invalid_json', 'request_aborted', 'service_unavailable', 'internal_error', 'method_not_allowed',
]);

function segment(id: string) {
  // Even percent-encoded dot segments are resolved by the browser's URL parser.
  if (typeof id !== 'string' || !id.trim() || id === '.' || id === '..' || /[\x00-\x1f]/.test(id)) {
    throw new WorldHttpError('invalid_identifier');
  }
  try { return encodeURIComponent(id); }
  catch { throw new WorldHttpError('invalid_identifier'); }
}

function endpoint(raw: string) {
  let url: URL;
  try { url = new URL(raw); }
  catch { throw new WorldHttpError('invalid_endpoint'); }
  const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  if ((url.protocol !== 'https:' && !(loopback && url.protocol === 'http:')) ||
      url.username || url.password || raw.includes('?') || raw.includes('#')) {
    throw new WorldHttpError('invalid_endpoint');
  }
  return url.href.replace(/\/+$/, '');
}

/** Transport only. The caller owns command IDs and explicitly queries unknown outcomes. */
export class DurableWorldPort implements WorldPort {
  readonly #worldId: string;
  readonly #playerId: string;
  readonly #base: string;
  readonly #player: string;
  readonly #token: string;
  readonly #fetch: typeof fetch;
  readonly #timeout: number;

  constructor(options: DurableWorldOptions) {
    const { worldId, playerId, token, timeoutMs = 10000 } = options;
    if (typeof token !== 'string' || !/^[!-~]+$/.test(token)) throw new WorldHttpError('invalid_token');
    if (!Number.isSafeInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > 60000) {
      throw new WorldHttpError('invalid_timeout');
    }
    this.#worldId = worldId;
    this.#playerId = playerId;
    this.#base = endpoint(options.baseUrl) + '/durable/worlds/' + segment(worldId);
    this.#player = '/players/' + segment(playerId);
    this.#token = token;
    this.#timeout = timeoutMs;
    this.#fetch = options.fetch ?? globalThis.fetch.bind(globalThis);
  }

  async read(): Promise<WorldView> {
    const data = await this.#request(this.#player + '/state');
    if (!isView(data) || data.worldId !== this.#worldId || data.player.id !== this.#playerId) {
      throw new WorldHttpError('invalid_response');
    }
    return data;
  }

  async submit({ id, type, payload }: WorldIntent): Promise<WorldReceipt> {
    segment(id);
    const data = await this.#request(this.#player + '/commands', { id, type, payload });
    return this.#receipt(data, id);
  }

  async receipt(id: string): Promise<WorldReceipt> {
    return this.#receipt(await this.#request('/commands/' + segment(id)), id);
  }

  #receipt(data: Record<string, unknown>, id: string): WorldReceipt {
    const { result } = data;
    if (data.worldId !== this.#worldId || data.playerId !== this.#playerId || data.id !== id) {
      throw new WorldHttpError('receipt_mismatch');
    }
    if (data.status === 'pending' && result === null) return { id, status: 'pending', result: null };
    // An applied SQL receipt may contain a rejected action. Do not infer victory from HTTP 200.
    if (data.status !== 'applied' || !isRecord(result) || !isRecord(result.outcome) ||
        result.outcome.commandId !== id || typeof result.status !== 'string' ||
        !['completed', 'rejected', 'accepted'].includes(result.status) ||
        result.outcome.ok !== (result.status !== 'rejected') ||
        result.outcome.completed !== (result.status !== 'accepted')) {
      throw new WorldHttpError('invalid_response');
    }
    return { id, status: 'applied', result: { status: result.status, outcome: result.outcome } };
  }

  async #request(path: string, input?: WorldIntent): Promise<Record<string, unknown>> {
    const ctrl = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;
    const deadline = new Promise<never>((_, reject) => {
      timer = setTimeout(() => {
        reject(new WorldHttpError('timeout'));
        ctrl.abort();
      }, this.#timeout);
    });
    try {
      const headers: Record<string, string> = { Authorization: 'Bearer ' + this.#token, Accept: 'application/json' };
      if (input) headers['Content-Type'] = 'application/json';
      const request = this.#fetch(this.#base + path, {
        method: input ? 'POST' : 'GET', headers, body: input ? JSON.stringify(input) : undefined,
        signal: ctrl.signal, redirect: 'error', cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer',
      });
      const response = await Promise.race([request, deadline]);
      const envelope: unknown = await Promise.race([response.json().catch(() => null), deadline]);
      if (!response.ok) {
        const code = isRecord(envelope) && typeof envelope.error === 'string' && apiCodes.has(envelope.error)
          ? envelope.error : 'http_error';
        const seconds = Number(response.headers.get('Retry-After'));
        throw new WorldHttpError(code, response.status,
          Number.isSafeInteger(seconds) && seconds > 0 ? Math.min(seconds, 86400) * 1000 : 0);
      }
      if (!isRecord(envelope) || envelope.ok !== true || !isRecord(envelope.data)) {
        throw new WorldHttpError('invalid_response');
      }
      return envelope.data;
    } catch (error) {
      if (error instanceof WorldHttpError) throw error;
      throw new WorldHttpError(ctrl.signal.aborted ? 'timeout' : 'network_error');
    } finally { clearTimeout(timer); }
  }
}
