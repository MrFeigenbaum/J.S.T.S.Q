# J.S.T.S.Q - Just Solve The Stupid Quiz!

**Author**: D4SHW00D

Universal floating quiz solver, real-time AI inspector, custom quiz & screenshot verifier (`Ctrl+V`), and auto-selector for **Mentimeter**, **Kahoot**, **Quizizz / Wayground**, **Google Forms**, **Microsoft Forms**, **Slido**, **Blooket**, **Gimkit**, **Canvas / Moodle / Blackboard**, and web tests across **Chromium**, **Firefox**, and **Safari**.

## Features

- **3 Fan-Made Themes + Persistent Local OST**: Switch between **Postal 2** (`Map Muzak`), **Cyberpunk 2077** (`The Rebel Path - Cello Version`), and **The Witcher 3** (`Gaunter O'Dimm's Song`) with local audio that persists across tabs and reloads while browser windows are open.
- **2-3 Step AI Verification + Explanations**: Cross-model staggered pass checking with adversarial tie-breaking and a clear concise explanation shown on every card.
- **Create Quiz + Screenshot (`Ctrl+V`) Verifier**: Paste a screenshot (`Ctrl+V`), drag-and-drop an image, or type a custom question + options to get an instant answer, verification status, and explanation (`Fast ~1-2s` or cross-model `Verify 2-Pass`).
- **Dual AI Providers**: Supports **Google Gemini** (`AIza...` / `AQ....` Vertex Express Mode, with Vision support) and **Nvidia NIM** (`nvapi-...`).
- **Safe Open-Question Autofill**: Open-ended / free-text fields are autofilled only and never auto-submitted so you can review before sending.
- **AFK / Fullscreen Game Mode**: Keeps quiz tabs alive (`autoDiscardable: false` on Chromium) and drives unthrottled background timers via the extension background worker.
- **Local Extension Storage**: API keys are stored locally in `chrome.storage.local` / `localStorage`, never written to site cookies or committed to Git.

---

## Supported Browsers & Installation

### 1. Chromium Browsers (Chrome, Edge, Brave, Chromium, Vivaldi, Opera)

Install once on your computer and all Chromium browsers will automatically check [`updates/update.xml`](updates/update.xml) on GitHub and update to every new version in the background without clicking Reload!

#### Windows
1. Download or clone this repository, then double-click [`installers/install-windows.bat`](installers/install-windows.bat) (accept the Administrator prompt).
2. Restart your browser(s) once (or open `chrome://policy` / `edge://policy` and click **Reload policies**).
- To uninstall later: run [`installers/uninstall-windows.bat`](installers/uninstall-windows.bat).

#### macOS
```bash
git clone https://github.com/MrFeigenbaum/J.S.T.S.Q.git
cd J.S.T.S.Q
chmod +x installers/install-macos.sh
./installers/install-macos.sh
```
- Restart your browser(s) once. To uninstall later: `./installers/uninstall-macos.sh`.

#### Linux
```bash
git clone https://github.com/MrFeigenbaum/J.S.T.S.Q.git
cd J.S.T.S.Q
chmod +x installers/install-linux.sh
./installers/install-linux.sh
```
- Restart your browser(s) once (or open `chrome://policy` and click **Reload policies**). To uninstall later: `./installers/uninstall-linux.sh`.

---

### 2. Mozilla Firefox (v128+)

J.S.T.S.Q builds a dedicated Firefox MV3 bundle (`updates/jstsq-firefox.xpi` + `updates/firefox-updates.json`, and staged folder `dist/firefox/`) using `"background": { "scripts": ["background.js"] }` and native background audio without Chromium's `offscreen` API.

- The OS policy installers (`install-windows.bat`, `install-macos.sh`, `install-linux.sh`) automatically configure Firefox `policies.json` (`ExtensionSettings` for `jstsq@mrfeigenbaum.github.io`) if Firefox is installed.
- **Important Mozilla Signing Requirement**:
  - **Standard Release Firefox** only installs `.xpi` packages cryptographically signed by Mozilla AMO. Maintainers can sign `updates/jstsq-firefox.xpi` for free (Unlisted self-distribution) via [`scripts/sign-firefox.ps1`](scripts/sign-firefox.ps1) using free AMO API keys from `https://addons.mozilla.org/developers/addon/api/key/`.
  - **Firefox Developer Edition / Nightly / ESR** (with `xpinstall.signatures.required = false` in `about:config`) can install the policy / unsigned `updates/jstsq-firefox.xpi` immediately.
  - **Quick Manual Load (Any Firefox)**: Run `node scripts/build-browsers.mjs --firefox-only`, open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on...**, and pick `dist/firefox/manifest.json`.

---

### 3. Apple Safari (macOS, Safari 16.4+ / 17+)

Apple requires Safari Web Extensions to be wrapped inside a native macOS app container using Xcode (this step cannot be compiled on Windows).

On a Mac with **Xcode** installed:
```bash
git clone https://github.com/MrFeigenbaum/J.S.T.S.Q.git
cd J.S.T.S.Q
chmod +x installers/build-safari-macos.sh
./installers/build-safari-macos.sh
```
1. Open the generated `dist/safari-xcode/J.S.T.S.Q for Safari/J.S.T.S.Q for Safari.xcodeproj` in Xcode and press **Cmd+R**.
2. In Safari, open **Settings -> Extensions** and enable **J.S.T.S.Q**.
3. If running locally without an Apple Developer ID signature, enable **Safari -> Settings -> Developer -> Allow Unsigned Extensions**.

---

## Manual Developer Install (Chromium, Does Not Auto-Update)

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
1. Syntax-checks all runtime `.js` and build `.mjs` scripts (`node --check`).
2. Bumps `"version"` in `manifest.json` (`-Bump patch` by default, or `-Bump minor` / `-Bump major` / `-Bump none`).
3. Packs a signed CRX3 bundle (`updates/jstsq.crx`) and updates `updates/update.xml`.
4. Builds `dist/firefox/`, `dist/safari/`, `updates/jstsq-firefox.xpi`, and `updates/firefox-updates.json` via [`scripts/build-browsers.mjs`](scripts/build-browsers.mjs).
5. Optionally signs `updates/jstsq-firefox.xpi` via Mozilla AMO Unlisted if `-SignFirefox` (or `AMO_JWT_ISSUER` + `AMO_JWT_SECRET` env vars) is set.
6. Commits (never committing `signing-key.pem` or `dist/`) and pushes to `origin main`.

> **Important**: Keep a safe personal backup of `signing-key.pem` (gitignored locally). Losing or changing `signing-key.pem` changes the Chromium Extension ID and breaks auto-updates for existing installs.
