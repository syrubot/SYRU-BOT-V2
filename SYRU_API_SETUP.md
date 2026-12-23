# SYRU API setup

A subset of commands uses external REST endpoints (media search, AI/image helpers, download utilities, and similar features). They now read a single base URL from `configCommands.json` rather than fetching an API address from an old project repository.

Set this value only when you have an API server that you own or are authorized to use:

```json
"envGlobal": {
  "syruApiBaseUrl": "https://your-api.example.com"
}
```

Keep the URL on one line and do not include a trailing slash. Some command endpoints may also need matching routes on your API server. Until configured, API-dependent commands return a clear configuration error instead of contacting a third-party host.

For commands that require a separate API key, set `syruApikey` in the same `envGlobal` object.
