// Exercise the HTTP client boundary with an injected fetch; no server or database required.
import assert from 'node:assert/strict';
import { DurableWorldPort, WorldHttpError, WorldSession } from 'tide-engine';

const token = 'fixture-token', worldId = 'http-test', playerId = 'P';
const options = { token, worldId, playerId, baseUrl: 'https://example.invalid' };
const view = {
  worldId, revision: 1, tick: 1, character: null, location: null,
  player: { id: playerId, name: null, status: 'active', controlMode: 'manual' },
  surroundings: { neighbors: [], people: [], organizations: [], events: [] },
  inventory: { shops: [], items: [], equipment: {} }, actionRules: {},
};
const calls = [];
const command = { id: 'id:1', type: 'update', payload: { next: 1 } };
const port = new DurableWorldPort({ ...options, fetch: async (url, init) => {
  const path = new URL(url).pathname;
  calls.push([init.method, path]);
  if (path.endsWith('/state')) return Response.json({ ok: true, data: view });
  if (init.method === 'POST') {
    assert.deepEqual(JSON.parse(init.body), command);
    return Response.json({ ok: true, data: { worldId, playerId, id: command.id, status: 'pending', result: null } });
  }
  return Response.json({ ok: false, error: 'expired_receipt' }, { status: 410 });
} });
assert.deepEqual(await port.read(), view);
assert.equal((await port.submit(command)).status, 'pending');
assert(!JSON.stringify(port).includes(token));
let saved = command;
const session = new WorldSession(port, { load: () => saved, save: next => { saved = next; } });
await assert.rejects(session.resume(), { code: 'expired_receipt', status: 410 });
assert.equal(session.canDismiss, true);
assert.deepEqual(session.current, view);
session.dismissMissing(command.id);
assert.equal(saved, null);
assert.deepEqual(calls, [
  ['GET', '/durable/worlds/http-test/players/P/state'],
  ['POST', '/durable/worlds/http-test/players/P/commands'],
  ['GET', '/durable/worlds/http-test/commands/id%3A1'],
  ['GET', '/durable/worlds/http-test/players/P/state'],
]);

const config = { ...options, baseUrl: 'https://example.invalid/proxy/' };
for (const baseUrl of ['http://example.invalid', 'https://user:pw@example.invalid', 'file:///tmp/', 'https://example.invalid/?key=x']) {
  assert.throws(() => new DurableWorldPort({ ...options, baseUrl }), { code: 'invalid_endpoint' });
}
await assert.rejects(port.receipt('..'), { code: 'invalid_identifier' });
const local = (mock, timeoutMs) => new DurableWorldPort({ ...config, timeoutMs, fetch: mock });
const mock = local(async (url, init) => {
  assert.equal(url, config.baseUrl + 'durable/worlds/http-test/commands/my%20id');
  assert.equal(init.headers.Authorization, 'Bearer ' + token);
  assert.equal(init.credentials, 'omit');
  assert.equal(init.redirect, 'error');
  return Response.json({ ok: false, error: 'rate_limited' }, { status: 429, headers: { 'Retry-After': '2' } });
});
await assert.rejects(mock.receipt('my id'), { code: 'rate_limited', status: 429, retryAfterMs: 2000 });
const bad = local(async () => Response.json({ ok: true, data: { worldId, playerId, id: 'wrong' } }));
await assert.rejects(bad.receipt('expected'), { code: 'receipt_mismatch' });
await assert.rejects(bad.read(), { code: 'invalid_response' });
const mismatched = local(async () => Response.json({ ok: true, data: {
  worldId, playerId, id: 'correct', status: 'applied',
  result: { status: 'completed', outcome: { ok: true, completed: true, commandId: 'different' } },
} }));
await assert.rejects(mismatched.receipt('correct'), { code: 'invalid_response' });
const malformed = structuredClone(view);
malformed.inventory.shops = [{ id: 'missing-stock', name: 'Broken', locationId: 'A' }];
await assert.rejects(local(async () => Response.json({ ok: true, data: malformed })).read(), { code: 'invalid_response' });
const fails = local(async () => { throw new Error(token); });
await assert.rejects(fails.read(), e => e instanceof WorldHttpError && e.message === 'network_error' && !JSON.stringify(e).includes(token));
const slow = local((_, init) => new Promise((_, reject) => init.signal.addEventListener('abort', () => reject(new Error()))), 10);
await assert.rejects(slow.read(), { code: 'timeout' });
await assert.rejects(local(() => new Promise(() => {}), 10).read(), { code: 'timeout' });
console.log('Durable HTTP transport: endpoints, URL encoding, headers, mismatches, backoff, redaction and timeout OK');
