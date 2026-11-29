import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = fileURLToPath(new URL('../', import.meta.url));
const parent = path.dirname(root.replace(/[\\/]$/, ''));
const revision = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
const light = JSON.parse(await readFile(path.join(root,'generated/color-theme.json'),'utf8')).appearances.find(value=>value.id==='light-default').values;
const artRoles = {
 '#1d1b20':'on-surface','#e2e0f9':'secondary-container','#f5eff7':'surface-container-low','#49454e':'on-surface-variant','#e6e0e9':'surface-container','#79747e':'outline','#e0dcf5':'secondary-container','#faf6fc':'surface','#e2dff7':'secondary-container','#fefbff':'surface','#cac4d0':'outline-variant','#ece6f0':'surface-container','#938f99':'outline','#4f378b':'on-primary-container','#65558f':'primary','#ffffff':'on-primary','#f7f2fa':'surface-container-low','#fef7ff':'surface','#f3edf7':'surface-container','#fdf7ff':'surface','#986078':'tertiary','#ded8e1':'outline-variant','#f8cce0':'tertiary-container','#e7dafa':'primary-container','#4a4458':'on-primary-container','#7b5266':'tertiary',
};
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
  if(repository==='tokens') for(const name of ['tool-foundry','tool-motion','tool-carousel-lab']) {
    const file='catalog/web/assets/images/'+name+'.svg';
    let svg=(await readFile(path.join(target,file),'utf8')).replaceAll('\r\n','\n');
    const variables=[...new Set(Object.values(artRoles))].map(role=>'--art-'+role+':'+light['md.sys.color.'+role]).join(';');
    svg=svg.replace(/\b(fill|stroke|flood-color)="(#[\da-f]{3,8})"/gi,(attribute,name,color)=>artRoles[color.toLowerCase()]?`${name}="var(--art-${artRoles[color.toLowerCase()]})"`:attribute);
    svg=svg.replace(/\bdata-brand-art(?=[\s>])/, 'data-brand-art=""');
    if(svg.includes('data-brand-art')) svg=svg.replace(/style="--art-[^"]*"/,`style="${variables}"`);
    else svg=svg.replace('<svg ',`<svg data-brand-art="" style="${variables}" `);
    await writeFile(path.join(target,file),svg);
    hashes[file]=createHash('sha256').update(svg).digest('hex');
  }
  const record = files => JSON.stringify({ repository: 'https://github.com/marmenlind/lindstruct-brand', revision, version: '0.1.0', files }, null, 2) + '\n';
  if(repository==='material-motion-lab') {
    await writeFile(path.join(target,'internal/web/logo-source.json'),record(Object.fromEntries(Object.entries(hashes).filter(([file])=>file.startsWith('internal/web/')))));
    await writeFile(path.join(target,provenance),record({'public/lindstruct-theme.css':hashes['public/lindstruct-theme.css']}));
  } else await writeFile(path.join(target,provenance),record(hashes));
  console.log(`Synced ${repository}`);
}
