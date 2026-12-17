#!/usr/bin/env bash
set -euo pipefail

INSTALL_DIR="${HOME}/.local/share/jstsq-extension"
CRON_TAG="# JSTSQ-AutoUpdate"

if command -v crontab >/dev/null 2>&1; then
  EXISTING_CRON="$(crontab -l 2>/dev/null || true)"
  if printf '%s\n' "${EXISTING_CRON}" | grep -q "${CRON_TAG}"; then
    printf '%s\n' "${EXISTING_CRON}" | grep -v "${CRON_TAG}" | crontab - || true
    echo "[REMOVED] Crontab entry (${CRON_TAG})"
  fi
fi

if [ -d "${INSTALL_DIR}" ]; then
  rm -rf "${INSTALL_DIR}"
  echo "[REMOVED] ${INSTALL_DIR}"
fi

echo "J.S.T.S.Q auto-updater and local extension folder removed on Linux."
echo "If J.S.T.S.Q is still listed in chrome://extensions, click Remove there."
