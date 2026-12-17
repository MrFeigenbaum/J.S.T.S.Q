#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
INSTALL_DIR="${HOME}/.local/share/jstsq-extension"
UPDATER_SH="${INSTALL_DIR}/auto-update.sh"
CRON_TAG="# JSTSQ-AutoUpdate"

mkdir -p "${INSTALL_DIR}"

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

json_ver() {
  if command -v python3 >/dev/null 2>&1; then
    python3 -c 'import json,sys; print(json.load(sys.stdin).get("version",""))'
  else
    grep -o '"version"[[:space:]]*:[[:space:]]*"[^"]*"' | head -n 1 | sed 's/.*"\([^"]*\)"$/\1/'
  fi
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
  LOCAL_VER="$(json_ver < "${LOCAL_MANIFEST}" || true)"
fi

REMOTE_JSON=""
if REMOTE_JSON="$(curl -fsSL --max-time 15 "${REMOTE_MANIFEST_URL}?t=$(date +%s)" 2>/dev/null)"; then
  REMOTE_VER="$(printf '%s' "${REMOTE_JSON}" | json_ver || true)"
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

echo "[1/2] Syncing latest J.S.T.S.Q runtime files into: ${INSTALL_DIR}"
"${UPDATER_SH}" "${REPO_ROOT}"

echo "[2/2] Registering silent 15-minute user cron job (no sudo needed)..."
if command -v crontab >/dev/null 2>&1; then
  EXISTING_CRON="$(crontab -l 2>/dev/null || true)"
  FILTERED_CRON="$(printf '%s\n' "${EXISTING_CRON}" | grep -v "${CRON_TAG}" || true)"
  {
    printf '%s\n' "${FILTERED_CRON}"
    printf '*/15 * * * * "%s" >/dev/null 2>&1 %s\n' "${UPDATER_SH}" "${CRON_TAG}"
  } | sed '/^$/N;/^\n$/D' | crontab -
  echo "[OK] Installed user crontab entry (${CRON_TAG})"
else
  echo "[WARN] crontab not found; run ${UPDATER_SH} manually or configure a systemd user timer."
fi

INSTALLED_VER="$(grep -o '"version"[[:space:]]*:[[:space:]]*"[^"]*"' "${INSTALL_DIR}/manifest.json" | head -n 1 | sed 's/.*"\([^"]*\)"$/\1/' || echo 'latest')"
echo ""
echo "SUCCESS! J.S.T.S.Q v${INSTALLED_VER} is installed and auto-sync is active!"
echo ""
echo "ONE-TIME BROWSER SETUP:"
echo "  1. Open chrome://extensions (or chromium://extensions, edge://extensions, brave://extensions)."
echo "  2. Enable Developer mode (top-right)."
echo "  3. Click Load unpacked and select:"
echo "       ${INSTALL_DIR}"
