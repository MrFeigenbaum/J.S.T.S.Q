import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const PEM_PATH = path.join(ROOT_DIR, 'signing-key.pem');
const MANIFEST_PATH = path.join(ROOT_DIR, 'manifest.json');
const UPDATES_DIR = path.join(ROOT_DIR, 'updates');
const INSTALLERS_DIR = path.join(ROOT_DIR, 'installers');
const BUILD_TMP_DIR = path.join(ROOT_DIR, '.build-tmp');
const STAGING_DIR = path.join(BUILD_TMP_DIR, 'ext');
const USER_DATA_DIR = path.join(BUILD_TMP_DIR, 'profile');

const CRX_OUTPUT_PATH = path.join(UPDATES_DIR, 'jstsq.crx');
const UPDATE_XML_PATH = path.join(UPDATES_DIR, 'update.xml');
const CODEBASE_URL = 'https://raw.githubusercontent.com/MrFeigenbaum/J.S.T.S.Q/main/updates/jstsq.crx';

const PROD_FILES = [
  'manifest.json',
  'background.js',
  'content.js',
  'pageWorld.js',
  'popup.html',
  'popup.js',
  'offscreen.html',
  'offscreen.js',
  'themes.js',
  'utils.js'
];
const PROD_DIRS = ['icons', 'audio'];

function ensureSigningKeyAndGetId() {
  let publicKeyDer;
  if (!fs.existsSync(PEM_PATH)) {
    const { privateKey, publicKey } = crypto.generateKeyPairSync('rsa', {
      modulusLength: 2048,
      privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
      publicKeyEncoding: { type: 'spki', format: 'der' }
    });
    fs.writeFileSync(PEM_PATH, privateKey, { encoding: 'utf8', mode: 0o600 });
    publicKeyDer = publicKey;
    console.log('[pack-crx] Generated new RSA-2048 signing key -> signing-key.pem');
    console.log('[pack-crx] IMPORTANT: Keep a safe local backup of signing-key.pem and NEVER commit it!');
  } else {
    const pem = fs.readFileSync(PEM_PATH, 'utf8');
    publicKeyDer = crypto.createPublicKey(pem).export({ type: 'spki', format: 'der' });
  }

  const digest = crypto.createHash('sha256').update(publicKeyDer).digest();
  let extId = '';
  for (let i = 0; i < 16; i++) {
    const byte = digest[i];
    extId += String.fromCharCode(97 + ((byte >> 4) & 0x0f));
    extId += String.fromCharCode(97 + (byte & 0x0f));
  }
  return extId;
}

function findChromiumBinary() {
  const candidates = process.platform === 'win32'
    ? [
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
        path.join(process.env.LOCALAPPDATA || '', 'Google\\Chrome\\Application\\chrome.exe'),
        'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
        'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
      ]
    : process.platform === 'darwin'
      ? [
          '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
          '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
          '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser'
        ]
      : [
          '/usr/bin/google-chrome',
          '/usr/bin/chromium',
          '/usr/bin/chromium-browser',
          '/usr/bin/microsoft-edge'
        ];

  for (const bin of candidates) {
    if (bin && fs.existsSync(bin)) return bin;
  }
  throw new Error('Could not find Google Chrome or Microsoft Edge binary to pack CRX3.');
}

function stageProductionFiles() {
  fs.rmSync(BUILD_TMP_DIR, { recursive: true, force: true });
  fs.mkdirSync(STAGING_DIR, { recursive: true });
  fs.mkdirSync(USER_DATA_DIR, { recursive: true });

  for (const file of PROD_FILES) {
    const src = path.join(ROOT_DIR, file);
    if (!fs.existsSync(src)) throw new Error(`Missing production file: ${file}`);
    fs.copyFileSync(src, path.join(STAGING_DIR, file));
  }
  for (const dir of PROD_DIRS) {
    const src = path.join(ROOT_DIR, dir);
    if (!fs.existsSync(src)) throw new Error(`Missing production folder: ${dir}`);
    fs.cpSync(src, path.join(STAGING_DIR, dir), { recursive: true });
  }
}

function packCrxWithBrowser(browserBin) {
  execFileSync(
    browserBin,
    [
      `--pack-extension=${STAGING_DIR}`,
      `--pack-extension-key=${PEM_PATH}`,
      `--user-data-dir=${USER_DATA_DIR}`,
      '--no-first-run',
      '--no-default-browser-check'
    ],
    { stdio: 'pipe', timeout: 30000 }
  );

  const producedCrx = path.join(BUILD_TMP_DIR, 'ext.crx');
  if (!fs.existsSync(producedCrx)) {
    throw new Error(`Expected CRX output not found at ${producedCrx}`);
  }

  const bytes = fs.readFileSync(producedCrx);
  if (bytes.length < 64 || bytes.subarray(0, 4).toString('ascii') !== 'Cr24') {
    throw new Error('Generated CRX file failed Cr24 magic header verification.');
  }

  fs.mkdirSync(UPDATES_DIR, { recursive: true });
  fs.copyFileSync(producedCrx, CRX_OUTPUT_PATH);
  return bytes.length;
}

function writeUpdateXml(extId, version) {
  fs.mkdirSync(UPDATES_DIR, { recursive: true });
  const xml =
`<?xml version='1.0' encoding='UTF-8'?>
<gupdate xmlns='http://www.google.com/update2/response' protocol='2.0'>
  <app appid='${extId}'>
    <updatecheck codebase='${CODEBASE_URL}' version='${version}' />
  </app>
</gupdate>
`;
  fs.writeFileSync(UPDATE_XML_PATH, xml, 'utf8');
}

function syncExtensionIdInInstallers(extId) {
  if (!fs.existsSync(INSTALLERS_DIR)) return;
  for (const name of fs.readdirSync(INSTALLERS_DIR)) {
    const filePath = path.join(INSTALLERS_DIR, name);
    if (!fs.statSync(filePath).isFile()) continue;
    let content = fs.readFileSync(filePath, 'utf8');
    let updated = content
      .replace(/__EXT_ID__/g, extId)
      .replace(/(EXT_ID\s*=\s*"?)([a-p]{32})("?)/g, `$1${extId}$3`);
    if (name.endsWith('.sh')) {
      updated = updated.replace(/\r\n/g, '\n');
    }
    if (updated !== content) {
      fs.writeFileSync(filePath, updated, 'utf8');
    }
  }
}

function main() {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const version = String(manifest.version || '').trim();
  if (!version) throw new Error('manifest.json is missing version');
  if (!manifest.update_url) throw new Error('manifest.json is missing update_url');

  const extId = ensureSigningKeyAndGetId();
  const browserBin = findChromiumBinary();

  try {
    stageProductionFiles();
    const crxBytes = packCrxWithBrowser(browserBin);
    writeUpdateXml(extId, version);
    syncExtensionIdInInstallers(extId);
    console.log(`[pack-crx] Packed jstsq.crx (${(crxBytes / (1024 * 1024)).toFixed(2)} MB)`);
    console.log(`[pack-crx] Extension ID: ${extId}`);
    console.log(`[pack-crx] Version:      ${version}`);
    console.log(`[pack-crx] Update XML:   updates/update.xml`);
  } finally {
    fs.rmSync(BUILD_TMP_DIR, { recursive: true, force: true });
  }
}

main();
