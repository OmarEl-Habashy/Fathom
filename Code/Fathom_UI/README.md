# Fathom UI mock

Clickable UI mock with two views of the same check: **Vibe-coder** and **Developer**, each at web and phone size.
All data is sample data; it is not connected to the RepoPilot backend yet.

Live version: https://claude.ai/artifact/BaYj43HDapMW3vcjuArbHK#dev-overview

## Run it locally

No install or build step. It uses JavaScript modules, so it needs a local web server (double-clicking `index.html` will not work).

```bash
cd Code/Fathom_UI
python -m http.server 8000
```

Then open http://localhost:8000/#dev-overview (developer) or http://localhost:8000/#builder-home (vibe-coder).

## Files

- `app.js`: routing and interactions
- `builder.js`, `builder.css`: vibe-coder view
- `dev.js`, `dev.css`: developer view
- `data.js`: sample data
- `scenes.js`: pixel-art scenes
- `tokens.css`, `app.css`: shared styles
- `vendor/pixelfx/`: third-party pixel effects (MIT, see its LICENSE and NOTICE)
