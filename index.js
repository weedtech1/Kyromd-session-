const express = require('express');
const app = express();
__path = __dirname
const bodyParser = require("body-parser");
const PORT = process.env.PORT || 8000;
let server = require('./qr'),
    code = require('./pair');
require('events').EventEmitter.defaultMaxListeners = 500;
const sessionStore = require('./session-store');
app.get('/session', (req, res) => {
  res.set('Cache-Control', 'no-store');
  const token = String(req.query.token || '');
  if (!/^[a-f0-9]{32}$/.test(token)) return res.status(400).json({ ready: false });
  const session = sessionStore.take(token);
  res.json(session ? { ready: true, session } : { ready: false });
});
app.use('/server', server);
app.use('/code', code);
app.use('/pair',async (req, res, next) => {
res.sendFile(__path + '/pair.html')
})
app.use('/qr',async (req, res, next) => {
res.sendFile(__path + '/qr.html')
})
app.use('/',async (req, res, next) => {
res.sendFile(__path + '/pair.html')
})
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
if (!process.env.VERCEL) app.listen(PORT, () => {
    console.log(`
Don't Forgot To Give Star WEEDTECH

 Server running on http://localhost:` + PORT)
})

module.exports = app

process.on('unhandledRejection', (e) => console.log('[unhandledRejection]', e && e.message ? e.message : e));
process.on('uncaughtException', (e) => console.log('[uncaughtException]', e && e.message ? e.message : e));
