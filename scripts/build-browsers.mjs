import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const MANIFEST_PATH = path.join(ROOT_DIR, 'manifest.json');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const FIREFOX_DIST_DIR = path.join(DIST_DIR, 'firefox');
const SAFARI_DIST_DIR = path.join(DIST_DIR, 'safari');
const UPDATES_DIR = path.join(ROOT_DIR, 'updates');

const XPI_OUTPUT_PATH = path.join(UPDATES_DIR, 'jstsq-firefox.xpi');
const FIREFOX_UPDATES_JSON_PATH = path.join(UPDATES_DIR, 'firefox-updates.json');

const FIREFOX_ADDON_ID = 'jstsq@mrfeigenbaum.github.io';
const FIREFOX_MIN_VERSION = '128.0';
const FIREFOX_UPDATE_JSON_URL = 'https://raw.githubusercontent.com/MrFeigenbaum/J.S.T.S.Q/main/updates/firefox-updates.json';
const FIREFOX_XPI_URL = 'https://raw.githubusercontent.com/MrFeigenbaum/J.S.T.S.Q/main/updates/jstsq-firefox.xpi';

const SHARED_FILES = [
  'background.js',
  'content.js',
  'pageWorld.js',
  'popup.html',
  'popup.js',
  'themes.js',
  'utils.js'
];
const SHARED_DIRS = ['icons', 'audio'];

/* ======== PURE-NODE POSIX ZIP BUILDER (FORWARDS-SLASH PATHS FOR FIREFOX XPI) ======== */
const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC32_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function toDosTimeDate(mtime) {
  const d = mtime instanceof Date ? mtime : new Date();
  const year = Math.max(1980, d.getFullYear());
  const dosTime =
    ((d.getHours() & 0x1f) << 11) |
    ((d.getMinutes() & 0x3f) << 5) |
    ((d.getSeconds() >> 1) & 0x1f);
  const dosDate =
    (((year - 1980) & 0x7f) << 9) |
    (((d.getMonth() + 1) & 0x0f) << 5) |
    (d.getDate() & 0x1f);
  return { dosTime, dosDate };
}

function collectFilesRecursive(baseDir, currentDir = baseDir, out = []) {
  const entries = fs.readdirSync(currentDir, { withFileTypes: true });
  entries.sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of entries) {
    const absPath = path.join(currentDir, entry.name);
    if (entry.isDirectory()) {
      collectFilesRecursive(baseDir, absPath, out);
    } else if (entry.isFile()) {
      const relPosix = path.relative(baseDir, absPath).split(path.sep).join('/');
      out.push({ absPath, relPosix });
    }
  }
  return out;
}

function writeZipArchive(sourceDir, outZipPath) {
  const files = collectFilesRecursive(sourceDir);
  const localChunks = [];
  const centralChunks = [];
  let offset = 0;

  for (const { absPath, relPosix } of files) {
    const raw = fs.readFileSync(absPath);
    const stat = fs.statSync(absPath);
    const { dosTime, dosDate } = toDosTimeDate(stat.mtime);
    const crc = crc32(raw);
    const nameBuf = Buffer.from(relPosix, 'utf8');

    const deflated = zlib.deflateRawSync(raw, { level: 9 });
    const useDeflate = deflated.length < raw.length;
    const method = useDeflate ? 8 : 0;
    const payload = useDeflate ? deflated : raw;

    const lfh = Buffer.alloc(30 + nameBuf.length);
    lfh.writeUInt32LE(0x04034b50, 0);   // Local file header signature
    lfh.writeUInt16LE(20, 4);           // Version needed to extract (2.0)
    lfh.writeUInt16LE(0x0800, 6);       // UTF-8 filename flag
    lfh.writeUInt16LE(method, 8);       // Compression method
    lfh.writeUInt16LE(dosTime, 10);
    lfh.writeUInt16LE(dosDate, 12);
    lfh.writeUInt32LE(crc, 14);
    lfh.writeUInt32LE(payload.length, 18);
    lfh.writeUInt32LE(raw.length, 22);
    lfh.writeUInt16LE(nameBuf.length, 26);
    lfh.writeUInt16LE(0, 28);
    nameBuf.copy(lfh, 30);

    localChunks.push(lfh, payload);

    const cdh = Buffer.alloc(46 + nameBuf.length);
    cdh.writeUInt32LE(0x02014b50, 0);   // Central directory file header signature
    cdh.writeUInt16LE((3 << 8) | 20, 4); // Unix + spec 2.0
    cdh.writeUInt16LE(20, 6);           // Version needed
    cdh.writeUInt16LE(0x0800, 8);       // UTF-8 filename flag
    cdh.writeUInt16LE(method, 10);
    cdh.writeUInt16LE(dosTime, 12);
    cdh.writeUInt16LE(dosDate, 14);
    cdh.writeUInt32LE(crc, 16);
    cdh.writeUInt32LE(payload.length, 20);
    cdh.writeUInt32LE(raw.length, 24);
    cdh.writeUInt16LE(nameBuf.length, 28);
    cdh.writeUInt16LE(0, 30);
    cdh.writeUInt16LE(0, 32);
    cdh.writeUInt16LE(0, 34);
    cdh.writeUInt16LE(0, 36);
    cdh.writeUInt32LE(0, 38);
    cdh.writeUInt32LE(offset, 42);
    nameBuf.copy(cdh, 46);

    centralChunks.push(cdh);
    offset += lfh.length + payload.length;
  }

  const centralDirBuf = Buffer.concat(centralChunks);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);    // End of central directory signature
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(files.length, 8);
  eocd.writeUInt16LE(files.length, 10);
  eocd.writeUInt32LE(centralDirBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  const archive = Buffer.concat([...localChunks, centralDirBuf, eocd]);
  fs.mkdirSync(path.dirname(outZipPath), { recursive: true });
  fs.writeFileSync(outZipPath, archive);

  if (archive.length < 32 || archive.subarray(0, 4).toString('binary') !== 'PK\x03\x04') {
    throw new Error(`ZIP verification failed for ${outZipPath}`);
  }
  return { bytes: archive.length, fileCount: files.length };
}

/* ======== MANIFEST TRANSFORMERS ======== */
function copySharedAssets(targetDir) {
  fs.rmSync(targetDir, { recursive: true, force: true });
  fs.mkdirSync(targetDir, { recursive: true });

  for (const file of SHARED_FILES) {
    const src = path.join(ROOT_DIR, file);
    if (!fs.existsSync(src)) throw new Error(`Missing shared runtime file: ${file}`);
    fs.copyFileSync(src, path.join(targetDir, file));
  }
  for (const dir of SHARED_DIRS) {
    const src = path.join(ROOT_DIR, dir);
    if (!fs.existsSync(src)) throw new Error(`Missing shared runtime dir: ${dir}`);
    fs.cpSync(src, path.join(targetDir, dir), { recursive: true });
  }
}

function buildFirefoxManifest(baseManifest) {
  const m = structuredClone(baseManifest);
  delete m.update_url;
  m.permissions = (m.permissions || []).filter(p => p !== 'offscreen');
  m.background = {
    scripts: ['background.js']
  };
  m.browser_specific_settings = {
    gecko: {
      id: FIREFOX_ADDON_ID,
      strict_min_version: FIREFOX_MIN_VERSION,
      update_url: FIREFOX_UPDATE_JSON_URL
    }
  };
  return m;
}

function buildSafariManifest(baseManifest) {
  const m = structuredClone(baseManifest);
  delete m.update_url;
  m.permissions = (m.permissions || []).filter(p => p !== 'offscreen');
  m.background = {
    scripts: ['background.js'],
    persistent: false
  };
  if (Array.isArray(m.web_accessible_resources) && m.web_accessible_resources[0]) {
    const res = m.web_accessible_resources[0].resources || [];
    if (!res.includes('pageWorld.js')) {
      res.push('pageWorld.js');
    }
    m.web_accessible_resources[0].resources = res;
  }
  return m;
}

function buildFirefox(baseManifest) {
  copySharedAssets(FIREFOX_DIST_DIR);
  const fxManifest = buildFirefoxManifest(baseManifest);
  fs.writeFileSync(
    path.join(FIREFOX_DIST_DIR, 'manifest.json'),
    JSON.stringify(fxManifest, null, 2) + '\n',
    'utf8'
  );

  const { bytes, fileCount } = writeZipArchive(FIREFOX_DIST_DIR, XPI_OUTPUT_PATH);
  const version = String(baseManifest.version || '').trim();
  const updatesJson = {
    addons: {
      [FIREFOX_ADDON_ID]: {
        updates: [
          {
            version,
            update_link: FIREFOX_XPI_URL,
            applications: {
              gecko: {
                strict_min_version: FIREFOX_MIN_VERSION
              }
            }
          }
        ]
      }
    }
  };
  fs.mkdirSync(UPDATES_DIR, { recursive: true });
  fs.writeFileSync(FIREFOX_UPDATES_JSON_PATH, JSON.stringify(updatesJson, null, 2) + '\n', 'utf8');

  console.log(`[build-browsers] Firefox staged:  dist/firefox/ (${fileCount} files)`);
  console.log(`[build-browsers] Firefox XPI:     updates/jstsq-firefox.xpi (${(bytes / (1024 * 1024)).toFixed(2)} MB)`);
  console.log(`[build-browsers] Firefox updates: updates/firefox-updates.json (v${version})`);
}

function buildSafari(baseManifest) {
  copySharedAssets(SAFARI_DIST_DIR);
  const sfManifest = buildSafariManifest(baseManifest);
  fs.writeFileSync(
    path.join(SAFARI_DIST_DIR, 'manifest.json'),
    JSON.stringify(sfManifest, null, 2) + '\n',
    'utf8'
  );
  const files = collectFilesRecursive(SAFARI_DIST_DIR);
  console.log(`[build-browsers] Safari staged:   dist/safari/ (${files.length} files)`);
}

function main() {
  const args = new Set(process.argv.slice(2));
  const firefoxOnly = args.has('--firefox-only');
  const safariOnly = args.has('--safari-only');

  const baseManifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const version = String(baseManifest.version || '').trim();
  if (!version) throw new Error('manifest.json is missing version');

  if (!safariOnly) {
    buildFirefox(baseManifest);
  }
  if (!firefoxOnly) {
    buildSafari(baseManifest);
  }
}

main();
