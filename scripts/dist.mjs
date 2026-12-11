#!/usr/bin/env node
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const outDir = path.resolve(process.argv[2] || path.join(root, '.dist-out'));
const registry = JSON.parse(fs.readFileSync(path.join(root, 'registry.json'), 'utf8'));

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(path.join(outDir, 'files'), { recursive: true });

function sha256Hex(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}
function sha512Sri(buf) {
  return 'sha512-' + crypto.createHash('sha512').update(buf).digest('base64');
}

const packages = {};
for (const entry of registry.plugins || []) {
  const pkgDir = path.join(root, 'packages', entry.id);
  const files = [];
  if (fs.existsSync(pkgDir) && fs.statSync(pkgDir).isDirectory()) {
    const destPkg = path.join(outDir, 'files', entry.id);
    fs.mkdirSync(destPkg, { recursive: true });
    for (const name of fs.readdirSync(pkgDir).sort()) {
      const full = path.join(pkgDir, name);
      if (!fs.statSync(full).isFile()) continue;
      const buf = fs.readFileSync(full);
      fs.writeFileSync(path.join(destPkg, name), buf);
      files.push({
        path: name,
        dist_path: `files/${entry.id}/${name}`,
        sha256: sha256Hex(buf),
        sha512: sha512Sri(buf),
        bytes: buf.length,
      });
    }
  } else if (Array.isArray(entry.remote_files)) {
    for (const rf of entry.remote_files) {
      files.push({ path: rf.path, url: rf.url, sha256: rf.sha256 });
    }
  }
  packages[entry.id] = {
    id: entry.id,
    name: entry.name || entry.id,
    kind: entry.kind || 'middleware',
    version: entry.version || '0.1.0',
    source: entry.source || 'literouter',
    official: Boolean(entry.official),
    url: entry.url || '',
    summary: entry.summary || { en: '', zh: '' },
    files,
  };
}

const indexDoc = { version: 1, generated_at: new Date().toISOString(), packages };
fs.writeFileSync(path.join(outDir, 'index.json'), JSON.stringify(indexDoc, null, 2) + '\n');
fs.writeFileSync(path.join(outDir, 'registry.json'), JSON.stringify(registry, null, 2) + '\n');
console.log(`Built dist index with ${Object.keys(packages).length} packages in ${outDir}`);
