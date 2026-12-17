# J.S.T.S.Q - Just Solve The Stupid Quiz!

**Author**: D4SHW00D

Universal floating quiz solver, real-time AI inspector, custom quiz & screenshot verifier (`Ctrl+V`), and auto-selector for **Mentimeter**, **Kahoot**, **Quizizz / Wayground**, **Google Forms**, **Microsoft Forms**, **Slido**, **Blooket**, **Gimkit**, **Canvas / Moodle / Blackboard**, and web tests.

## Features

- **3 Fan-Made Themes + Persistent Local OST**: Switch between **Postal 2** (`Map Muzak`), **Cyberpunk 2077** (`The Rebel Path - Cello Version`), and **The Witcher 3** (`Gaunter O'Dimm's Song`) with local audio that persists across tabs and reloads while Chrome windows are open.
- **Create Quiz + Screenshot (`Ctrl+V`) Verifier**: Paste a screenshot (`Ctrl+V`), drag-and-drop an image, or type a custom question + options to get an instant answer, verification status, and explanation (`Fast ~1-2s` or cross-model `Verify 2-Pass`).
- **Dual AI Providers**: Supports **Google Gemini** (`AIza...` / `AQ....` Vertex Express Mode, with Vision support) and **Nvidia NIM** (`nvapi-...`).
- **Safe Open-Question Autofill**: Open-ended / free-text fields are autofilled only and never auto-submitted so you can review before sending.
- **AFK / Fullscreen Game Mode**: Keeps quiz tabs alive (`autoDiscardable: false`) and drives unthrottled background timers via the service worker.
- **Local Extension Storage**: API keys are stored locally in `chrome.storage.local` / `localStorage`, never written to site cookies or committed to Git.

---

## Automatic Background Updates (Recommended for Friends)

Install once on your computer and Chrome / Edge / Brave / Chromium / Vivaldi / Opera will automatically check `updates/update.xml` on GitHub and update to every new version in the background without clicking Reload!

> **Note**: Works across **Windows**, **macOS**, and **Linux** for all **Chromium-based browsers** (Google Chrome, Microsoft Edge, Brave, Chromium, Vivaldi, Opera). Firefox and Safari use different extension formats and are not supported.

### Windows (Chrome, Edge, Brave, Chromium, Vivaldi, Opera)
1. Download or clone this repository, then double-click [`installers/install-windows.bat`](installers/install-windows.bat) (accept the Administrator prompt).
2. Restart your browser(s) once (or open `chrome://policy` / `edge://policy` and click **Reload policies**).
- To uninstall later: run [`installers/uninstall-windows.bat`](installers/uninstall-windows.bat).

### macOS (Chrome, Edge, Brave, Chromium, Vivaldi, Opera)
```bash
git clone https://github.com/MrFeigenbaum/J.S.T.S.Q.git
cd J.S.T.S.Q
chmod +x installers/install-macos.sh
./installers/install-macos.sh
```
- Restart your browser(s) once. To uninstall later: `./installers/uninstall-macos.sh`.

### Linux (Chrome, Chromium, Edge, Brave, Vivaldi, Opera)
```bash
git clone https://github.com/MrFeigenbaum/J.S.T.S.Q.git
cd J.S.T.S.Q
chmod +x installers/install-linux.sh
./installers/install-linux.sh
```
- Restart your browser(s) once (or open `chrome://policy` and click **Reload policies**). To uninstall later: `./installers/uninstall-linux.sh`.

---

## Manual Developer Install (Does Not Auto-Update)

1. Open `chrome://extensions/` (or `edge://extensions/`).
2. Enable **Developer mode** in the top-right corner.
3. Click **Load unpacked** and select the cloned `J.S.T.S.Q` folder.

---

## Releasing Updates (Maintainer Workflow)

Make your edits, then run one command from PowerShell in the repo root:

```powershell
.\release.ps1
```

That automatically:
1. Syntax-checks all runtime `.js` files (`node --check`).
2. Bumps `"version"` in `manifest.json` (`-Bump patch` by default, or `-Bump minor` / `-Bump major` / `-Bump none`).
3. Packs a signed CRX3 bundle (`updates/jstsq.crx`) and updates `updates/update.xml`.
4. Commits (never committing `signing-key.pem`) and pushes to `origin main`.

> **Important**: Keep a safe personal backup of `signing-key.pem` (gitignored locally). Losing or changing `signing-key.pem` changes the Extension ID and breaks auto-updates for existing installs.
