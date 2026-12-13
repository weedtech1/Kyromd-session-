const { makeid } = require('./gen-id');
const express = require('express');
const os = require('os');
const path = require('path');
const { waitUntil } = require('@vercel/functions');
const fs = require('fs');
let router = express.Router();
const pino = require("pino");
// Baileys est charge avec import() (require() echoue sur Vercel : ERR_REQUIRE_ESM)
let makeWASocket, delay, Browsers, makeCacheableSignalKeyStore, jidNormalizedUser, fetchLatestBaileysVersion, useMultiFileAuthState;
async function loadBaileys() {
    if (makeWASocket) return;
    const m = await import('@whiskeysockets/baileys');
    const b = m.default && m.default.default ? m.default : m;
    ({ delay, Browsers, makeCacheableSignalKeyStore, jidNormalizedUser, fetchLatestBaileysVersion, useMultiFileAuthState } = b);
    makeWASocket = b.default;
}

const sessionStore = require('./session-store');
const SESSION_PREFIX = process.env.SESSION_PREFIX || 'kyromd~';
function removeFile(FilePath) {
    if (!fs.existsSync(FilePath)) return false;
    fs.rmSync(FilePath, { recursive: true, force: true });
}
router.get('/', async (req, res) => {
    try { await loadBaileys(); } catch (e) {
        console.log('[baileys]', e);
        return res.status(500).send({ code: 'Erreur Baileys: ' + e.message });
    }
    const id = makeid();
    const token = sessionStore.newToken();
    let num = req.query.number;
    let codeRequested = false;
    // Vercel : garder la fonction active apres la reponse (max 300s)
    const dir = path.join(os.tmpdir(), id);
    let finished = false, current = null, release;
    waitUntil(new Promise((r) => { release = r; }));
    const finish = () => {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        try { current && current.ws.close(); } catch (e) {}
        removeFile(dir);
        release();
    };
    const timer = setTimeout(finish, 280000);
    async function WEEDTECH_XD_PAIR_CODE() {
        if (finished) return;
        const {
            state,
            saveCreds
        } = await useMultiFileAuthState(dir);
        try {
var items = ["Safari"];
function selectRandomItem(array) {
  var randomIndex = Math.floor(Math.random() * array.length);
  return array[randomIndex];
}
var randomItem = selectRandomItem(items);
            
            let waVersion;
            try { waVersion = (await fetchLatestBaileysVersion()).version; } catch (e) { console.log('version fetch failed, using default'); }
            let sock = makeWASocket({
                ...(waVersion ? { version: waVersion } : {}),
                auth: {
                    creds: state.creds,
                    keys: makeCacheableSignalKeyStore(state.keys, pino({ level: "fatal" }).child({ level: "fatal" })),
                },
                printQRInTerminal: false,
                generateHighQualityLinkPreview: true,
                logger: pino({ level: "fatal" }).child({ level: "fatal" }),
                syncFullHistory: false,
                browser: Browsers.macOS('Chrome')
            });
            current = sock;
            sock.ev.on('creds.update', saveCreds);
            if (!sock.authState.creds.registered && !codeRequested) {
                codeRequested = true;
                await delay(1500);
                num = num.replace(/[^0-9]/g, '');
                const code = await sock.requestPairingCode(num);
                console.log('[WA] pairing code generated for', num);
                if (!res.headersSent) {
                    await res.send({ code, token });
                }
            }
            sock.ev.on("connection.update", async (s) => {

    const {
                    connection,
                    lastDisconnect
                } = s;
                
                if (connection) console.log('[WA]', connection, lastDisconnect && lastDisconnect.error && lastDisconnect.error.output ? lastDisconnect.error.output.statusCode : '');
                if (connection == "open") {
                    await delay(8000);
                    let data = fs.readFileSync(path.join(dir, 'creds.json'));
                    let rf = path.join(dir, 'creds.json');
                    function generateRandomText() {
                        const prefix = "3EB";
                        const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
                        let randomText = prefix;
                        for (let i = prefix.length; i < 22; i++) {
                            const randomIndex = Math.floor(Math.random() * characters.length);
                            randomText += characters.charAt(randomIndex);
                        }
                        return randomText;
                    }
                    const randomText = generateRandomText();
                    let sentOk = false;
                    try {


                        
                        const string_session = Buffer.from(data).toString('base64');
                        let md = SESSION_PREFIX + string_session;
                        sessionStore.put(token, md);
                        let code = await sendRetry(sock, { text: md });
                        sentOk = true;
                        let desc = `*Hey there, WEEDTECH User!* 👋🏻

Thanks for using *WEEDTECH* — your session has been successfully created!

🔐 *Session ID:* Sent above  
⚠️ *Keep it safe!* Do NOT share this ID with anyone.

——————

*💻 Source Code:*  
Fork & explore the project on GitHub:  
https://github.com/WeedTech 

——————

> *© Powered by Weedtech*
Stay cool and hack smart. ✌🏻`; 
                        await sendRetry(sock, { text: desc }).catch(e => console.log('[WA] info message failed (ignored):', e && e.message ? e.message : e))
                    } catch (e) {
                            let ddd = await sendRetry(sock, { text: 'Erreur: ' + (e && e.message ? e.message : String(e)) }).catch(() => {});
                            let desc = `Hey there, WEEDTECH User!* 👋🏻

Thanks for using *WEEDTECH* — your session has been successfully created!

🔐 *Session ID:* Sent above  
⚠️ *Keep it safe!* Do NOT share this ID with anyone.

——————

*💻 Source Code:*  
Fork & explore the project on GitHub:  
https://github.com/WeedTech 

——————

> *© Powered by Weedtech*
Stay cool and hack smart. ✌🏻`;
                            await sendRetry(sock, { text: desc }).catch(e => console.log('[WA] info message failed (ignored):', e && e.message ? e.message : e))
                    }
                    console.log(sentOk ? '[WA] session sent OK' : '[WA] session NOT sent to WhatsApp (available on the web page)');
                    await sessionStore.waitTaken(token, sentOk ? 45000 : 240000);
                    await delay(10);
                    finish();
                } else if (connection === "close" && !finished && lastDisconnect && lastDisconnect.error && lastDisconnect.error.output.statusCode != 401) {
                    await delay(10);
                    WEEDTECH_XD_PAIR_CODE();
                }
            });
        } catch (err) {
            console.log("service restated");
            finish();
            if (!res.headersSent) {
                await res.send({ code: "❗ Service Unavailable" });
            }
        }
    }
   return await WEEDTECH_XD_PAIR_CODE();
});/*
setInterval(() => {
    console.log("☘️ 𝗥𝗲𝘀𝘁𝗮𝗿𝘁𝗶𝗻𝗴 𝗽𝗿𝗼𝗰𝗲𝘀𝘀...");
    process.exit();
}, 180000); //30min*/

// Envoi fiable du Session ID : jid normalise + nouvelles tentatives
async function sendRetry(sock, content, opts) {
    const targets = [jidNormalizedUser(sock.user.id)];
    if (sock.user.lid) targets.push(jidNormalizedUser(sock.user.lid));
    targets.push(sock.user.id);
    let lastErr;
    for (let i = 0; i < 4; i++) {
        for (const jid of targets) {
            try {
                console.log('[WA] sending to', jid, '(try ' + (i + 1) + ')');
                return await sock.sendMessage(jid, content, opts);
            } catch (e) {
                lastErr = e;
                console.log('[WA] send failed:', e && e.message ? e.message : e);
            }
        }
        await delay(3000);
    }
    throw lastErr;
}

module.exports = router;
