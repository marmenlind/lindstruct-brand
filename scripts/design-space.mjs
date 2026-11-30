// A conceptual design landscape, generated as vectors so it stays sharp at any size.
// Two Gaussian peaks illustrate the difference between improving one approach
// and finding a better one. This is an illustration, not measured product data.
export function designSpaceSVG(roles) {
  const columns = 36, rows = 26;
  const mix = (a, b, amount) => '#' + [1, 3, 5].map(offset => Math.round(
    parseInt(a.slice(offset, offset + 2), 16) * (1 - amount) +
    parseInt(b.slice(offset, offset + 2), 16) * amount,
  ).toString(16).padStart(2, '0')).join('');
  const height = (x, y) =>
    1.35 * Math.exp(-((x + 1.65) ** 2 / 0.9 + (y - 0.45) ** 2 / 1.15)) +
    2.8 * Math.exp(-((x - 1.35) ** 2 / 1.15 + (y + 0.1) ** 2 / 1.3));
  const project = (x, y, z = height(x, y)) => [600 + x * 105 - y * 65, 440 + x * 15 + y * 43 - z * 110];
  const point = (x, y) => project(x, y).map(value => value.toFixed(2)).join(',');
  const grid = Array.from({ length: rows + 1 }, (_, row) => Array.from({ length: columns + 1 }, (_, column) => {
    const x = -3.5 + column * 7 / columns, y = -2.5 + row * 5 / rows;
    return { x, y, z: height(x, y) };
  }));
  const base = roles['surface-container-lowest'];
  const blue = mix(base, roles['primary-container'], 0.85);
  const green = mix(base, roles['tertiary-container'], 0.9);
  const polygons = [];
  for (let row = 0; row < rows; row++) for (let column = 0; column < columns; column++) {
    const corners = [grid[row][column], grid[row][column + 1], grid[row + 1][column + 1], grid[row + 1][column]];
    const x = corners.reduce((sum, p) => sum + p.x, 0) / 4;
    const y = corners.reduce((sum, p) => sum + p.y, 0) / 4;
    const h = height(x, y);
    const light = Math.max(0, Math.min(1, (height(x - 0.08, y - 0.08) - h) * 4 + 0.5));
    const fill = mix(mix(blue, green, Math.max(0, Math.min(1, (x + 0.4) / 2))), base, light * 0.3);
    polygons.push({ depth: x * 7150 + y * 11550 + h * 5490,
      svg: `<path d="M${corners.map(p => point(p.x, p.y)).join('L')}Z" fill="${fill}"/>` });
  }
  // Paint rear faces first. Drawing a separate grid over the whole surface would
  // show hidden edges through the peaks, so each face carries its own mesh edge.
  polygons.sort((a, b) => a.depth - b.depth);
  const peaks = [[-1.65, 0.45, roles.primary], [1.35, -0.1, roles.tertiary]].map(([x, y, color]) => {
    const [cx, cy] = project(x, y);
    return `<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="14" fill="${color}" opacity=".14"/><circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="5" fill="${color}"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 680" width="1200" height="680" fill="none"><title>A wider design space</title><desc>A landscape with a smaller peak and a higher peak beyond it, illustrating a local maximum.</desc><g stroke-linejoin="round" stroke="${roles.primary}" stroke-width="1.1" stroke-opacity=".35">${polygons.map(p => p.svg).join('')}</g>${peaks.join('')}</svg>\n`;
}
