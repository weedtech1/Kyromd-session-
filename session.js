// Restaure creds.json a partir de SESSION_ID (format du generateur Weedtech : kyromd~<base64>)
const fs = require('fs');
const path = require('path');

const PREFIX = process.env.SESSION_PREFIX || 'kyromd~';

function restoreSession(sessionId, dir) {
  const credsPath = path.join(dir, 'creds.json');
  if (fs.existsSync(credsPath)) return 'existing';          // deja present : on ne l'ecrase pas
  if (!sessionId) return 'missing';
  let b64 = sessionId.trim();
  b64 = b64.replace(PREFIX, '').replace(/^session~/, '');      // accepte aussi les anciennes sessions
  let json;
  try {
    json = Buffer.from(b64, 'base64').toString('utf8');
    JSON.parse(json);                                        // verifie que c'est du JSON valide
  } catch (e) {
    throw new Error('SESSION_ID invalide (format attendu : ' + PREFIX + '<base64>)');
  }
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(credsPath, json);
  return 'restored';
}

module.exports = { restoreSession, PREFIX };
