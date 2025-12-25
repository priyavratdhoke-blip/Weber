# Dark Window Browser — Demo

This is a minimal, static demo of a dark-themed "Windows-style" browser window with a single bottom bar containing navigation, the address field, tabs and controls.

How to run
- Open [index.html](index.html) in your local browser (double-click or use `open`/`xdg-open`).

Notes
- This is a UI mock and uses an `iframe` for page rendering. Some external sites block embedding (`X-Frame-Options`), so those pages may not load.
- No server or build step required.
 - To run as a desktop app, install dependencies and run with Electron (instructions below).

Files
- [index.html](index.html) — main UI
- [style.css](style.css) — dark theme and layout
- [app.js](app.js) — tabs and navigation logic

Electron (Windows) packaging

1) Install dependencies (run on your development machine):

```bash
npm install
npm run start    # launches the Electron app
```

2) Create a Windows distributable (recommended to run on a Windows machine or use CI):

```bash
npm run dist
```

Notes on building for Windows
- Building a native Windows installer from Linux may require extra tooling (Wine) and is error-prone. For easiest results, run `npm run dist` on a Windows machine or add a GitHub Actions workflow to produce Windows artifacts.
- `electron-builder` is configured to create an NSIS installer; add a `build/icon.ico` file if you want a custom icon.

If you want, I can add a GitHub Actions workflow to build Windows installers automatically.

CI (GitHub Actions)

I added a workflow that builds a Windows installer on pushes to `main` and on manual dispatch. The workflow file is `.github/workflows/windows-build.yml` and runs on `windows-latest`, producing artifacts in the `dist` folder.

Secrets and signing

- If you want signed installers, add signing credentials as repository secrets (`CSC_LINK`, `CSC_KEY_PASSWORD`) and configure the `build` section in `package.json` accordingly.
- Building on a Windows runner avoids Wine-related complexity. Use the uploaded artifacts from the workflow run for distribution.


Next steps I can do if you want:
- Convert this to an Electron desktop app for a real windowed experience
- Add bookmarks, history, or persistence
- Improve tab bar visuals or add draggable tabs
