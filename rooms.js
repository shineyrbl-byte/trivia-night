// One handler for all games with rooms: read the room, let the game change it, and write it back if nobody was faster.
import { randomInt } from 'node:crypto';
const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ', bad = (m, status = 400) => Object.assign(new Error(m), { status });
export const rooms = (G, ops, prefix) => async function handle(b, store, clock = Date.now) {
  const key = String(b?.key ?? ''); if (!/^[a-z0-9]{16,40}$/.test(key)) throw bad('Please reload the page.'); const see = (r, now) => G.view(r, key, now, Number(b.have) || 0, Number(b.no) || 0);
  if (b.op === 'create') { for (let i = 0; i < 6; i++) { const now = clock(), code = Array.from({ length: 4 }, () => ABC[randomInt(ABC.length)]).join(''), r = G.newRoom(code, key, b.name, now); if (await store.create(prefix + code, r, now)) return see(r, now); } throw bad('Could not make a room. Try again.', 503); }
  const code = String(b.code ?? '').toUpperCase(), op = b.op === 'state' ? null : Object.hasOwn(ops, b.op) ? ops[b.op] : undefined; if (!/^[A-Z]{4}$/.test(code)) throw bad('A room code has four letters.'); if (op === undefined) throw bad('Unknown move.');
  for (let i = 0; i < 8; i++) { const got = await store.get(prefix + code), now = clock(); if (!got) throw bad('No room has that code.', 404); const r = got.room; let change = G.tick(r, now); if (op) { op(r, key, b, now); change = true; } if (G.touch(r, key, now)) change = true; if (!change || (await store.put(prefix + code, got.v, r, now))) return see(r, now); await new Promise((q) => setTimeout(q, randomInt(20, 90))); }
  throw bad('Everybody tapped at once. Try again.', 409);
};
