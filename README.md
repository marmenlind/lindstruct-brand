# Lindstruct brand

Shared color theme for TokenCatalog, Foundry, and Motion Lab.

`theme.json` defines the primary, secondary, and tertiary HCT palettes. Material
Color Utilities 0.3.0 generates every semantic color role using Tonal Spot at
default, medium, and high contrast in light and dark mode. Neutral palettes
follow the blue source color. There are no manual semantic color overrides.

```sh
npm ci
npm run build
npm run check
npm run sync
```

The sync command copies the theme into sibling `tokens`, `token-foundry`, and
`material-motion-lab` checkouts. Each copy records its source revision and file
checksums. Commit changes here before syncing so consumers record that revision.

`generated/color-theme.css` supplies Material custom properties. Import it after
component styles and set `data-theme="light"` or `"dark"` and
`data-contrast="default"`, `"medium"`, or `"high"` on the document element.
Without `data-theme`, the stylesheet follows the system light/dark preference.
Reference palette declarations are emitted once; appearance blocks contain only
semantic roles and decorative extensions.
`generated/color-theme.json` supplies the same values to token browsers and
exporters. Captured Material 1P/3P data remains separate from this generated theme.

`generated/logos/` contains fixed light SVG, PNG, and lossless WebP marks for
Catalog, Foundry, and Motion Lab. Geometry lives in `source/logos/`. The frame,
paper and connector use generated light roles; the clay, ochre and olive accents
in `logo-palette.json` retain the reviewed Paper matched logo palette.
