// Stockage temporaire (memoire) du Session ID pour l'afficher sur la page web.
// Le token est aleatoire, a usage unique, et expire apres 15 minutes.
const crypto = require('crypto');
const store = new Map();

function newToken() { return crypto.randomBytes(16).toString('hex'); }
function put(token, session) { store.set(token, { session, t: Date.now() }); }
function take(token) {
  const e = store.get(token);
  if (!e) return null;
  store.delete(token);
  return e.session;
}
async function waitTaken(token, ms) {
  const end = Date.now() + ms;
  while (Date.now() < end && store.has(token)) await new Promise((r) => setTimeout(r, 1000));
}
setInterval(() => {
  for (const [k, v] of store) if (Date.now() - v.t > 15 * 60 * 1000) store.delete(k);
}, 60000).unref();

module.exports = { newToken, put, take, waitTaken };
