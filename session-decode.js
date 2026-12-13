// A mettre dans ton bot : decode le SESSION_ID et recree creds.json
const fs = require('fs');
const path = require('path');
const PREFIX = process.env.SESSION_PREFIX || 'session~';

function restoreSession(sessionId, dir = './session') {
  if (!sessionId || !sessionId.startsWith(PREFIX)) throw new Error('SESSION_ID invalide');
  const json = Buffer.from(sessionId.slice(PREFIX.length), 'base64').toString('utf8');
  JSON.parse(json); // verifie que c'est du JSON valide
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'creds.json'), json);
}
module.exports = { restoreSession };
