# J.S.T.S.Q - Just Solve The Stupid Quiz!

**Author**: D4SHW00D

Universal floating quiz solver, real-time AI inspector, custom quiz & screenshot verifier (`Ctrl+V`), and auto-selector for **Mentimeter**, **Kahoot**, **Quizizz / Wayground**, **Google Forms**, **Microsoft Forms**, **Slido**, **Blooket**, **Gimkit**, **Canvas / Moodle / Blackboard**, and web tests across **Chromium**, **Firefox**, and **Safari**.

## Features

- **3 Fan-Made Themes + Persistent Local OST**: Switch between **Postal 2** (`Map Muzak`), **Cyberpunk 2077** (`The Rebel Path - Cello Version`), and **The Witcher 3** (`Gaunter O'Dimm's Song`) with local audio that persists across tabs and reloads while browser windows are open.
- **2-3 Step AI Verification + Explanations**: Cross-model staggered pass checking with adversarial tie-breaking, quiz-intent awareness, and a clear explanation shown on every card.
- **Create Quiz + Screenshot (`Ctrl+V`) Verifier**: Paste a screenshot (`Ctrl+V`), drag-and-drop an image, or type a custom question + options to get an instant answer, verification status, and explanation (`Fast ~1-2s` or cross-model `Verify 2-Pass`).
- **Dual AI Providers**: Supports **Google Gemini** (`AIza...` / `AQ....` Vertex Express Mode, with Vision support) and **Nvidia NIM** (`nvapi-...`).
- **Safe Open-Question Autofill**: Open-ended / free-text fields are autofilled only and never auto-submitted so you can review before sending.
- **AFK / Fullscreen Game Mode**: Keeps quiz tabs alive (`autoDiscardable: false` on Chromium) and drives unthrottled background timers via the extension background worker.
- **Local Extension Storage**: API keys are stored locally in `chrome.storage.local` / `localStorage`, never written to site cookies or committed to Git.

---

## Automatic Background Updates + Auto-Reload (Recommended for Friends)

Because Chrome and Edge on personal (non-domain / non-MDM) PCs block off-store GitHub URLs in enterprise `ExtensionInstallForcelist` policies, J.S.T.S.Q includes a **zero-admin background auto-sync + automatic reload** installer!

Run the installer **once**, click **Load unpacked** **once**, and from then on:
- A silent user-level background task checks GitHub every 15 minutes and updates the local folder whenever a new release is pushed.
- J.S.T.S.Q detects the new version on disk automatically (every 5 minutes and on browser startup) and calls `chrome.runtime.reload()` by itself - **no opening `chrome://extensions` and no clicking Reload ever again!**

### 1. Chromium Browsers (Chrome, Edge, Brave, Chromium, Vivaldi, Opera)

#### Windows (No Administrator prompt needed)
1. Download or clone this repository and double-click [`installers/install-windows.bat`](installers/install-windows.bat).
2. It syncs the extension to `%LOCALAPPDATA%\JSTSQ-Extension`, registers the silent 15-minute `JSTSQ-AutoUpdate` user task, and copies the folder path to your clipboard.
3. Open `chrome://extensions` (or `edge://extensions` / `brave://extensions` / `opera://extensions`), enable **Developer mode**, click **Load unpacked**, and paste (`Ctrl+V`) the path.
- To uninstall later: run [`installers/uninstall-windows.bat`](installers/uninstall-windows.bat).

#### macOS (No `sudo` needed)
```bash
git clone https://github.com/MrFeigenbaum/J.S.T.S.Q.git
cd J.S.T.S.Q
chmod +x installers/install-macos.sh
./installers/install-macos.sh
```
- Then open `chrome://extensions` (or Edge/Brave/Opera), enable **Developer mode**, click **Load unpacked**, and paste the copied folder path (`~/Library/Application Support/JSTSQ-Extension`).
- To uninstall later: `./installers/uninstall-macos.sh`.

#### Linux (No `sudo` needed)
```bash
git clone https://github.com/MrFeigenbaum/J.S.T.S.Q.git
cd J.S.T.S.Q
chmod +x installers/install-linux.sh
./installers/install-linux.sh
```
- Then open `chrome://extensions` (or Chromium/Brave/Edge), enable **Developer mode**, click **Load unpacked**, and select `~/.local/share/jstsq-extension`.
- To uninstall later: `./installers/uninstall-linux.sh`.

> **Optional Store Distribution**: If you want zero Developer Mode installs in the future (1-click install link for friends), you can publish J.S.T.S.Q as an **Unlisted** extension on the Chrome Web Store / Edge Add-ons (\$5 one-time Chrome Web Store developer registration).

---

### 2. Mozilla Firefox (v128+)

J.S.T.S.Q builds a dedicated Firefox MV3 bundle (`updates/jstsq-firefox.xpi`, `updates/firefox-updates.json`, and `dist/firefox/`) using `"background": { "scripts": ["background.js"] }` and native background audio without Chromium's `offscreen` API.

- **Quick Load (Any Firefox)**: Run `node scripts/build-browsers.mjs --firefox-only`, open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on...**, and pick `dist/firefox/manifest.json`.
- **Release Firefox XPI Signing**: Standard Release Firefox only permanently installs `.xpi` packages signed by Mozilla AMO. Maintainers can sign `updates/jstsq-firefox.xpi` for free (Unlisted self-distribution) via [`scripts/sign-firefox.ps1`](scripts/sign-firefox.ps1) with free AMO API keys from `https://addons.mozilla.org/developers/addon/api/key/`. Firefox Developer Edition / Nightly / ESR (with `xpinstall.signatures.required = false`) can install unsigned `.xpi` files directly.

---

### 3. Apple Safari (macOS, Safari 16.4+ / 17+)

Apple requires Safari Web Extensions to be wrapped inside a native macOS app container using Xcode (cannot be compiled on Windows).

On a Mac with **Xcode** installed:
```bash
git clone https://github.com/MrFeigenbaum/J.S.T.S.Q.git
cd J.S.T.S.Q
chmod +x installers/build-safari-macos.sh
./installers/build-safari-macos.sh
```
1. Open the generated `dist/safari-xcode/J.S.T.S.Q for Safari/J.S.T.S.Q for Safari.xcodeproj` in Xcode and press **Cmd+R**.
2. In Safari, open **Settings -> Extensions** and enable **J.S.T.S.Q** (plus **Develop -> Allow Unsigned Extensions** if not signed with an Apple Developer ID).

---

## Releasing Updates (Maintainer Workflow)

Make your edits, then run one command from PowerShell in the repo root:

```powershell
.\release.ps1
```

That automatically:
1. Syntax-checks all runtime `.js` and build `.mjs` scripts (`node --check`).
2. Bumps `"version"` in `manifest.json` (`-Bump patch` by default, or `-Bump minor` / `-Bump major` / `-Bump none`).
3. Packs a signed CRX3 bundle (`updates/jstsq.crx`) and updates `updates/update.xml`.
4. Builds `dist/firefox/`, `dist/safari/`, `updates/jstsq-firefox.xpi`, and `updates/firefox-updates.json` via [`scripts/build-browsers.mjs`](scripts/build-browsers.mjs).
5. Commits (never committing `signing-key.pem` or `dist/`) and pushes to `origin main`. Friends' background updaters automatically pick up the new version within 15 minutes and reload the extension automatically!

> **Important**: Keep a safe personal backup of `signing-key.pem` (gitignored locally). Losing or changing `signing-key.pem` changes the Chromium Extension ID.
