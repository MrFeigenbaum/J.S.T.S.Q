#!/usr/bin/env bash
set -euo pipefail

if [ "$(uname -s)" != "Darwin" ]; then
  echo "ERROR: Safari Web Extensions can only be built on macOS with Xcode installed."
  exit 1
fi

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
SAFARI_DIST="${ROOT_DIR}/dist/safari"
XCODE_OUT="${ROOT_DIR}/dist/safari-xcode"

if ! xcrun safari-web-extension-converter --help >/dev/null 2>&1; then
  echo "ERROR: Xcode Command Line Tools / safari-web-extension-converter not found."
  echo "Install Xcode from the Mac App Store, then run: sudo xcode-select --switch /Applications/Xcode.app"
  exit 1
fi

echo "[safari] Staging Safari MV3 extension into dist/safari/..."
if command -v node >/dev/null 2>&1; then
  node "${ROOT_DIR}/scripts/build-browsers.mjs" --safari-only
else
  python3 - "${ROOT_DIR}" "${SAFARI_DIST}" << 'PY'
import json, os, shutil, sys

root_dir, out_dir = sys.argv[1], sys.argv[2]
shared_files = ["background.js", "content.js", "pageWorld.js", "popup.html", "popup.js", "themes.js", "utils.js"]
shared_dirs = ["icons", "audio"]

if os.path.exists(out_dir):
    shutil.rmtree(out_dir)
os.makedirs(out_dir, exist_ok=True)

for f in shared_files:
    shutil.copy2(os.path.join(root_dir, f), os.path.join(out_dir, f))
for d in shared_dirs:
    shutil.copytree(os.path.join(root_dir, d), os.path.join(out_dir, d))

with open(os.path.join(root_dir, "manifest.json"), "r", encoding="utf-8") as f:
    m = json.load(f)

m.pop("update_url", None)
m["permissions"] = [p for p in m.get("permissions", []) if p != "offscreen"]
m["background"] = {"scripts": ["background.js"], "persistent": False}

war = m.get("web_accessible_resources", [])
if war and isinstance(war[0], dict):
    res = war[0].get("resources", [])
    if "pageWorld.js" not in res:
        res.append("pageWorld.js")
    war[0]["resources"] = res

with open(os.path.join(out_dir, "manifest.json"), "w", encoding="utf-8") as f:
    json.dump(m, f, indent=2)
    f.write("\n")
PY
fi

rm -rf "${XCODE_OUT}"
mkdir -p "${XCODE_OUT}"

echo "[safari] Converting dist/safari/ into native Xcode Safari Web Extension project..."
xcrun safari-web-extension-converter "${SAFARI_DIST}" \
  --project-location "${XCODE_OUT}" \
  --app-name "J.S.T.S.Q for Safari" \
  --bundle-identifier "com.mrfeigenbaum.jstsq.safari" \
  --macos-only \
  --no-open \
  --force

echo ""
echo "[OK] Xcode project generated in: ${XCODE_OUT}/J.S.T.S.Q for Safari"
echo "Next steps:"
echo "  1. Open '${XCODE_OUT}/J.S.T.S.Q for Safari/J.S.T.S.Q for Safari.xcodeproj' in Xcode."
echo "  2. Press Cmd+R to build and run the app."
echo "  3. In Safari -> Settings -> Extensions, enable J.S.T.S.Q (and enable Develop -> Allow Unsigned Extensions if self-signed)."
