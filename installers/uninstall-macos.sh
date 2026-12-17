#!/usr/bin/env bash
set -euo pipefail

INSTALL_DIR="${HOME}/Library/Application Support/JSTSQ-Extension"
PLIST_PATH="${HOME}/Library/LaunchAgents/com.mrfeigenbaum.jstsq.autoupdate.plist"

if [ -f "${PLIST_PATH}" ]; then
  launchctl bootout "gui/$(id -u)" "${PLIST_PATH}" 2>/dev/null || launchctl unload "${PLIST_PATH}" 2>/dev/null || true
  rm -f "${PLIST_PATH}"
  echo "[REMOVED] ${PLIST_PATH}"
fi

if [ -d "${INSTALL_DIR}" ]; then
  rm -rf "${INSTALL_DIR}"
  echo "[REMOVED] ${INSTALL_DIR}"
fi

echo "J.S.T.S.Q auto-updater and local extension folder removed on macOS."
echo "If J.S.T.S.Q is still listed in chrome://extensions, click Remove there."
