#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
INSTALL_DIR="${HOME}/Library/Application Support/JSTSQ-Extension"
PLIST_PATH="${HOME}/Library/LaunchAgents/com.mrfeigenbaum.jstsq.autoupdate.plist"
UPDATER_SH="${INSTALL_DIR}/auto-update.sh"

mkdir -p "${INSTALL_DIR}" "${HOME}/Library/LaunchAgents"

cat > "${UPDATER_SH}" << 'EOF'
#!/usr/bin/env bash
set -euo pipefail

INSTALL_DIR="$(cd "$(dirname "$0")" && pwd)"
FALLBACK_REPO="${1:-}"
LOG_PATH="${INSTALL_DIR}/.update.log"
LOCAL_MANIFEST="${INSTALL_DIR}/manifest.json"
REMOTE_MANIFEST_URL="https://raw.githubusercontent.com/MrFeigenbaum/J.S.T.S.Q/main/manifest.json"
REMOTE_ZIP_URL="https://github.com/MrFeigenbaum/J.S.T.S.Q/archive/refs/heads/main.zip"

log_msg() {
  echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1" >> "${LOG_PATH}"
}

copy_runtime() {
  local src="$1"
  local files=(manifest.json background.js content.js offscreen.html offscreen.js pageWorld.js popup.html popup.js themes.js utils.js)
  for f in "${files[@]}"; do
    cp -f "${src}/${f}" "${INSTALL_DIR}/${f}"
  done
  rm -rf "${INSTALL_DIR}/icons" "${INSTALL_DIR}/audio"
  cp -R "${src}/icons" "${INSTALL_DIR}/icons"
  cp -R "${src}/audio" "${INSTALL_DIR}/audio"
}

LOCAL_VER=""
if [ -f "${LOCAL_MANIFEST}" ]; then
  LOCAL_VER="$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1])).get("version",""))' "${LOCAL_MANIFEST}" 2>/dev/null || true)"
fi

REMOTE_JSON=""
if REMOTE_JSON="$(curl -fsSL --max-time 15 "${REMOTE_MANIFEST_URL}?t=$(date +%s)" 2>/dev/null)"; then
  REMOTE_VER="$(python3 -c 'import json,sys; print(json.loads(sys.argv[1]).get("version",""))' "${REMOTE_JSON}" 2>/dev/null || true)"
else
  if [ ! -f "${LOCAL_MANIFEST}" ] && [ -n "${FALLBACK_REPO}" ] && [ -f "${FALLBACK_REPO}/manifest.json" ]; then
    copy_runtime "${FALLBACK_REPO}"
    log_msg "Installed from local repository fallback."
    exit 0
  fi
  log_msg "Version check skipped (offline or GitHub unreachable)."
  exit 0
fi

if [ -n "${LOCAL_VER}" ] && [ -n "${REMOTE_VER}" ] && [ "${LOCAL_VER}" = "${REMOTE_VER}" ]; then
  exit 0
fi

TMP_DIR="$(mktemp -d)"
trap 'rm -rf "${TMP_DIR}"' EXIT
if curl -fsSL --max-time 60 "${REMOTE_ZIP_URL}" -o "${TMP_DIR}/main.zip"; then
  unzip -q "${TMP_DIR}/main.zip" -d "${TMP_DIR}/extract"
  FOUND_MANIFEST="$(find "${TMP_DIR}/extract" -maxdepth 3 -name manifest.json | head -n 1)"
  if [ -z "${FOUND_MANIFEST}" ]; then
    log_msg "Downloaded archive missing manifest.json."
    exit 1
  fi
  SRC_ROOT="$(dirname "${FOUND_MANIFEST}")"
  copy_runtime "${SRC_ROOT}"
  log_msg "Synced extension files: '${LOCAL_VER}' -> '${REMOTE_VER}'"
elif [ ! -f "${LOCAL_MANIFEST}" ] && [ -n "${FALLBACK_REPO}" ] && [ -f "${FALLBACK_REPO}/manifest.json" ]; then
  copy_runtime "${FALLBACK_REPO}"
  log_msg "Installed from local repository fallback after download failure."
fi
EOF
chmod +x "${UPDATER_SH}"

echo "[1/3] Syncing latest J.S.T.S.Q runtime files into: ${INSTALL_DIR}"
"${UPDATER_SH}" "${REPO_ROOT}"

echo "[2/3] Registering silent 15-minute LaunchAgent updater (no sudo needed)..."
cat > "${PLIST_PATH}" << EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>com.mrfeigenbaum.jstsq.autoupdate</string>
  <key>ProgramArguments</key>
  <array>
    <string>/usr/bin/env</string>
    <string>bash</string>
    <string>${UPDATER_SH}</string>
  </array>
  <key>RunAtLoad</key>
  <true/>
  <key>StartInterval</key>
  <integer>900</integer>
</dict>
</plist>
EOF

launchctl bootout "gui/$(id -u)" "${PLIST_PATH}" 2>/dev/null || launchctl unload "${PLIST_PATH}" 2>/dev/null || true
launchctl bootstrap "gui/$(id -u)" "${PLIST_PATH}" 2>/dev/null || launchctl load "${PLIST_PATH}"

echo "[3/3] Copying extension folder path to clipboard..."
printf '%s' "${INSTALL_DIR}" | pbcopy 2>/dev/null || true

INSTALLED_VER="$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1])).get("version",""))' "${INSTALL_DIR}/manifest.json" 2>/dev/null || echo 'latest')"
echo ""
echo "SUCCESS! J.S.T.S.Q v${INSTALLED_VER} is installed and auto-sync is active!"
echo ""
echo "ONE-TIME BROWSER SETUP:"
echo "  1. Open chrome://extensions (or edge://extensions, brave://extensions, opera://extensions)."
echo "  2. Enable Developer mode (top-right)."
echo "  3. Click Load unpacked and select (copied to clipboard):"
echo "       ${INSTALL_DIR}"
echo ""
echo "For Firefox temporary/dev load: node scripts/build-browsers.mjs --firefox-only -> about:debugging -> dist/firefox/manifest.json"
echo "For Safari on macOS: ./installers/build-safari-macos.sh"
