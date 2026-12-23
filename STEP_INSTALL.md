# SYRU BOT V2 — Installation guide

## Android / Termux

1. Install Node.js 20 and Git in Termux.
2. Extract the project ZIP into a writable folder.
3. Open the project folder in Termux.
4. Run `npm install`.
5. Edit `config.json` and add your own Facebook account details and Facebook numeric user ID to `adminBot`.
6. Keep `account.txt` private. If you use a Facebook appState, place your own appState there; never share it publicly.
7. Run `npm start`.

## PC / VPS

Install Node.js 20.x and npm, extract the ZIP, run `npm install`, configure your own credentials, and run `npm start`.

## Optional services

- Dashboard: disabled by default. Enable `dashBoard.enable` only after configuring Google OAuth and reCAPTCHA in `config.json`.
- Gmail OAuth: configure `credentials.gmailAccount` in `config.json` to use email notifications and Drive features.
- reCAPTCHA: configure `credentials.gRecaptcha` if dashboard verification is enabled.
- External command API: set `envGlobal.syruApiBaseUrl` in `configCommands.json` to an API endpoint you own or are authorized to use.

**Do not upload populated `config.json` or `account.txt` to a public repository.**

Contact: SAYAN RHUSTAN — https://wa.me/48699540823
