# Weedtech Session Generator

Generate session IDs for WhatsApp bots using [`@whiskeysockets/baileys`](https://github.com/whiskeysockets/baileys).

## Features

- Web-based **QR** and **pairing code** login
- Session ID sent to your own WhatsApp (`session~<base64>`), no third-party storage
- Deploy on Heroku, Render, Koyeb or self-host

## Usage

1. `npm install`
2. `npm start` (port from `PORT`, default 8000)
3. Open the site, pair with QR or pairing code, then copy the Session ID sent to your WhatsApp
4. In your bot, restore it with `session-decode.js` (`restoreSession(SESSION_ID)`)

## Env

- `PORT`: web port
- `SESSION_PREFIX`: session prefix (default `session~`)

> Keep your Session ID private: anyone who has it controls your WhatsApp account.

© Weedtech
