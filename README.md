# SYRU BOT V2

**SYRU BOT V2** is a Node.js-based Facebook Messenger automation and community bot project.

**Development:** SAYAN RHUSTAN  
**Bot name:** SYRU  
**Version:** 2.0.0  
**WhatsApp:** [Message 404.! SAYAN RHUSTAN OS on WhatsApp](https://wa.me/48699540823)

## Requirements

- Node.js 20.x
- npm 7 or newer
- A Facebook session exported by you, stored locally in `account.txt` or supplied through the supported login flow

## Install and run

```bash
npm install
npm start
```

## First-time setup

1. Open `config.json` and set your own Facebook account/login details and your numeric Facebook user ID in `adminBot`.
2. Keep your session file private. Never publish `account.txt`, OAuth refresh tokens, passwords, or API secrets.
3. Dashboard starts disabled by default. To enable it, set `dashBoard.enable` to `true` after configuring Gmail OAuth and reCAPTCHA in `config.json`.
4. Commands that use external SYRU API services require `envGlobal.syruApiBaseUrl` in `configCommands.json`. Leave it blank until you have an API endpoint that you own or are authorized to use.
5. Start the bot with `npm start`.

## Project structure

- `SYRU.js` — main application entry
- `index.js` — restart supervisor
- `bot/` — login, message handlers, event handling
- `scripts/cmds/` — bot commands
- `scripts/events/` — event handlers
- `dashboard/` — optional web dashboard
- `config.json` — main configuration
- `configCommands.json` — command settings and API endpoint configuration

## Security notes

This project uses Facebook user-session automation. Use an account you control, comply with the platform's terms, and avoid unsolicited or bulk messaging. The ZIP distribution is shipped with blank credentials and an empty `account.txt`; configure your own secrets locally.

## Credits and licensing

SYRU BOT V2 branding, project configuration, and this distribution are maintained by **SAYAN RHUSTAN**. Upstream and third-party copyright/license notices that apply to included components are retained in `LICENSE` and `THIRD_PARTY_NOTICES.md`.
