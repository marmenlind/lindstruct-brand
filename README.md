# Lindstruct brand

Shared color theme, typography, and logos for Lindstruct products.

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

## Typography

`typography.json` defines the editorial scale and semantic usage roles, following
Google Design's display, heading, card, and reading hierarchy. Generated CSS is
opt in through `data-type` attributes; existing Forge controls and captured
Material typography remain independent. The Lindstruct site consumes these
outputs at build time from this checkout.

See [the role table and reference measurements](docs/typography.md) for where to
use each role and how the responsive sizes work. `fonts/` contains the production
WOFF2 files and licenses. Full source fonts remain in `source/fonts/`.

## Illustrations

`generated/illustrations/design-space-{light,dark}.svg` is the Lindstruct site's
local-maxima landscape. `scripts/design-space.mjs` generates the surface from
two Gaussian peaks with the generated primary and tertiary color roles. The
vector mesh stays sharp at any size; its geometry is shared by both appearances.
This is a conceptual illustration, not measured product data. The normal build
and freshness check include both assets.
