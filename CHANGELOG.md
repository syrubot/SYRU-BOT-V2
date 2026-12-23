# Changelog — SYRU BOT V2

## 2.0.0 — Rebranded distribution

- Updated the project and bot identity to SYRU BOT V2 / SYRU.
- Set development credit and WhatsApp contact to SAYAN RHUSTAN.
- Renamed the main runtime file to `SYRU.js` and updated the start supervisor.
- Removed previous operator account/session values and OAuth/API secrets from the distributed configuration.
- Moved external API base URL configuration to `configCommands.json`.
- Disabled the old upstream self-updater to prevent it from overwriting this distribution.
- Retained the existing command, event, database, and dashboard structure.
