import config from './typography.json' with { type: 'json' };

export { config as typography };

export function typographyScale() {
  return Object.fromEntries(Object.entries(config.scale).map(([name, token]) => {
    const { base, ...values } = token;
    if (!config.defaults[base]) throw Error(`Unknown typography base: ${base}`);
    return [name, { ...config.defaults[base], ...values }];
  }));
}

export function typographyCSS() {
  const scale = typographyScale();
  const lines = ['/* Generated from @lindstruct/brand typography.json. Opt in with data-type. */'];
  for (const font of Object.values(config.fonts)) {
    const width = font.width[0] === font.width[1] ? `${font.width[0]}%` : font.width.map(value => `${value}%`).join(' ');
    lines.push(`@font-face { font-family: '${font.family}'; src: url('../fonts/${font.file}') format('woff2'); font-style: normal; font-weight: ${font.weight.join(' ')}; font-stretch: ${width}; font-display: swap; }`);
  }
  lines.push(':root {');
  for (const [name, token] of Object.entries(scale)) {
    const font = config.fonts[token.font];
    if (!font) throw Error(`Unknown font: ${token.font}`);
    const declarations = {
      family: `'${font.family}', ${font.fallback}`,
      size: `${token.size[0] / 16}rem`,
      weight: token.weight,
      width: `${token.width}%`,
      'line-height': token.lineHeight,
      tracking: `${token.tracking / 16}rem`,
      // Optical size follows the rendered size. Grade remains neutral in both appearances.
      axes: token.font === 'display' ? `'GRAD' ${token.grade}` : 'normal',
    };
    for (const [property, value] of Object.entries(declarations)) lines.push(`  --ls-type-${name}-${property}: ${value};`);
  }
  for (const [role, name] of Object.entries(config.roles)) {
    if (!scale[name]) throw Error(`Unknown typography scale: ${name}`);
    for (const property of ['family', 'size', 'weight', 'width', 'line-height', 'tracking', 'axes']) {
      lines.push(`  --ls-type-${role}-${property}: var(--ls-type-${name}-${property});`);
    }
  }
  for (const [name, treatment] of Object.entries(config.treatments)) {
    lines.push(`  --ls-type-treatment-${name}-width: ${treatment.width}%;`);
    if (treatment.counterWidth !== undefined) lines.push(`  --ls-type-treatment-${name}-counter-width: ${treatment.counterWidth};`);
    if (treatment.tracking !== undefined) lines.push(`  --ls-type-treatment-${name}-tracking: ${treatment.tracking};`);
  }
  lines.push('}');
  const { fluidStart, fluidEnd, expandedFrom } = config.reference;
  lines.push(`@media (min-width: ${expandedFrom / 16}rem) {`, '  :root {');
  for (const [name, { size: [min, max] }] of Object.entries(scale)) {
    if (min === max) continue;
    const slope = (max - min) / (fluidEnd - fluidStart);
    const intercept = min - slope * fluidStart;
    // Same fluid range as Google Design, capped at the reference's 1920px size.
    lines.push(`    --ls-type-${name}-size: clamp(${min / 16}rem, calc(${Number((intercept / 16).toFixed(8))}rem + ${Number((slope * 100).toFixed(8))}vw), ${max / 16}rem);`);
  }
  lines.push('  }', '}');
  for (const role of Object.keys(config.roles)) {
    lines.push(`[data-type="${role}"] {`,
      `  font-family: var(--ls-type-${role}-family);`,
      `  font-size: var(--ls-type-${role}-size);`,
      `  font-weight: var(--ls-type-${role}-weight);`,
      `  font-stretch: var(--ls-type-${role}-width);`,
      `  line-height: var(--ls-type-${role}-line-height);`,
      `  letter-spacing: var(--ls-type-${role}-tracking);`,
      '  font-optical-sizing: auto;',
      `  font-variation-settings: var(--ls-type-${role}-axes);`,
      '}');
  }
  for (const [name, treatment] of Object.entries(config.treatments)) {
    lines.push(`[data-type-treatment="${name}"] {`, `  font-stretch: var(--ls-type-treatment-${name}-width);`);
    if (treatment.counterWidth !== undefined) lines.push(`  font-variation-settings: 'GRAD' ${config.defaults.display.grade}, 'XTRA' var(--ls-type-treatment-${name}-counter-width);`);
    if (treatment.tracking !== undefined) lines.push(`  letter-spacing: var(--ls-type-treatment-${name}-tracking);`);
    lines.push('}');
  }
  return lines.join('\n') + '\n';
}
