import test from 'node:test';
import assert from 'node:assert/strict';
import { Hct, MaterialDynamicColors, argbFromHex, hexFromArgb } from '@material/material-color-utilities';
import { materialTheme } from './theme.mjs';
test('default appearances reproduce the approved fully generated theme', () => {
  const light = materialTheme();
  const dark = materialTheme({ theme: 'dark' });
  assert.equal(light.roles.primary, '#3f627d');
  assert.equal(dark.roles.primary, '#a7cbe9');
  assert.equal(light.roles['secondary-container'], '#d8e4f0');
  assert.equal(dark.roles['secondary-container'], '#3d4852');
  assert.equal(light.roles.tertiary, '#326941');
});
test('all roles come directly from the same scheme across six appearances', () => {
  for (const theme of ['light', 'dark']) for (const contrast of ['default', 'medium', 'high']) {
    const result = materialTheme({ theme, contrast });
    assert.equal(Object.keys(result.roles).length, 54);
    for (const [name, role] of Object.entries(MaterialDynamicColors)) if (typeof role?.getArgb === 'function') {
      const key = name.replace(/[A-Z]/g, character => '-' + character.toLowerCase());
      assert.equal(result.roles[key], hexFromArgb(role.getArgb(result.scheme)));
    }
    assert.ok(Math.abs(Hct.fromInt(argbFromHex(result.roles.primary)).hue - 242.77223583506026) < 3);
  }
});
