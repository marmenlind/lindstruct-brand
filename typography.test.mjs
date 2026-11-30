import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { typography, typographyScale } from './typography.mjs';

test('semantic roles resolve to supported font ranges and readable text styles', async () => {
  const scale = typographyScale();
  for (const [role, name] of Object.entries(typography.roles)) {
    const token = scale[name];
    assert.ok(token, `${role} must resolve`);
    const font = typography.fonts[token.font];
    assert.ok(token.weight >= font.weight[0] && token.weight <= font.weight[1], role);
    assert.ok(token.width >= font.width[0] && token.width <= font.width[1], role);
    assert.ok(token.size[0] > 0 && token.size[1] >= token.size[0], role);
    assert.ok(token.lineHeight >= 1, role);
  }
  for (const role of ['description', 'prose', 'navigation', 'feature-label', 'metadata']) {
    assert.equal(scale[typography.roles[role]].width, 100, `${role} remains unexpanded`);
  }
  for (const font of Object.values(typography.fonts)) {
    const bytes = await readFile(new URL(`fonts/${font.file}`, import.meta.url));
    assert.equal(bytes.subarray(0, 4).toString(), 'wOF2');
    assert.ok((await readFile(new URL(`fonts/${font.license}`, import.meta.url), 'utf8')).includes('SIL OPEN FONT LICENSE'));
  }
});
