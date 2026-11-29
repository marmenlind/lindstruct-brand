import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = fileURLToPath(new URL('../', import.meta.url));
const parent = path.dirname(root.replace(/[\\/]$/, ''));
const revision = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
const destinations = {
  tokens: { 'theme.json': 'forge/material/brand/theme.json', 'theme.mjs': 'forge/material/brand/theme.mjs', 'generated/color-theme.json': 'forge/material/brand/color-theme.json', 'generated/color-theme.css': 'forge/material/brand/color-theme.css' },
  'token-foundry': { 'generated/color-theme.css': 'brand/color-theme.css' },
  'material-motion-lab': { 'generated/color-theme.css': 'public/lindstruct-theme.css' },
};
const logos = {
 tokens: [['catalog.svg','forge/site/logo.svg'],['catalog.png','forge/site/logo-250x250.png'],['catalog.webp','forge/site/logo-250x250.webp'],['catalog.png','catalog/web/assets/images/logo.png'],['catalog.png','catalog/web/assets/images/logo-250x250.png']],
 'token-foundry': [['foundry.svg','public/logo.svg'],['foundry.png','figma/assets/community/logo.png']],
 'material-motion-lab': [['motion-lab.svg','internal/web/logo.svg'],['motion-lab.png','internal/web/logo-250x250.png'],['motion-lab.webp','internal/web/logo-250x250.webp']],
};
for (const [repository, files] of Object.entries(destinations)) {
  const target = path.join(parent, repository), hashes = {};
  for (const [source, destination] of [...Object.entries(files), ...logos[repository].map(([source,destination])=>['generated/logos/'+source,destination])]) {
    const bytes = await readFile(path.join(root, source));
    await mkdir(path.dirname(path.join(target, destination)), { recursive: true });
    await writeFile(path.join(target, destination), bytes);
    hashes[destination] = createHash('sha256').update(bytes).digest('hex');
  }
  const provenance = repository === 'tokens' ? 'forge/material/brand/source.json' : repository === 'token-foundry' ? 'brand/source.json' : 'public/lindstruct-theme.source.json';
  await writeFile(path.join(target, provenance), JSON.stringify({ repository: 'https://github.com/sojupie/lindstruct-brand', revision, version: '0.1.0', files: hashes }, null, 2) + '\n');
  console.log(`Synced ${repository}`);
}
