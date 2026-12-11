#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const outFile = path.resolve(process.argv[2] || path.join(process.cwd(), 'tagged.json'));
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';

async function ghJson(url) {
  const headers = { 'Accept': 'application/vnd.github+json', 'User-Agent': 'literouter-plugins-tagged/1.0' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

const plugins = [];
try {
  const search = await ghJson('https://api.github.com/search/repositories?q=topic:literouter-plugin+archived:false&sort=stars&order=desc&per_page=100');
  for (const repo of search.items || []) {
    if (!repo.full_name || repo.fork) continue;
    plugins.push({
      id: repo.name.toLowerCase().replace(/[^a-z0-9_-]/g, '-'),
      name: repo.name,
      repo: repo.full_name,
      spec: `github:${repo.full_name}`,
      kind: 'middleware',
      version: '0.0.0',
      source: 'github',
      official: false,
      stars: repo.stargazers_count || 0,
      url: repo.html_url || `https://github.com/${repo.full_name}`,
      summary: { en: repo.description || '', zh: repo.description || '' },
    });
  }
} catch (err) {
  console.error(`Warning: GitHub topic search failed: ${err.message}`);
}

const doc = { version: 1, generated_at: new Date().toISOString(), plugins };
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(doc, null, 2) + '\n');
console.log(`Wrote ${plugins.length} tagged plugins to ${outFile}`);
