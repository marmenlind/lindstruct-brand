# Typography

`typography.json` owns Lindstruct's type families, variable font settings,
responsive scale, and usage roles. `npm run build` produces
`generated/typography.css` and `generated/typography.json`. The styles are opt in:
they do not change Material reference tokens or Forge component typography.

Import the generated stylesheet and keep `fonts/` next to its parent directory,
or rewrite its font URLs when bundling. Use a role on the text element:

```html
<h1 data-type="page-title">Design systems</h1>
<p data-type="intro">…</p>
<h2 data-type="section-heading">Tools</h2>
<h3 data-type="project-title">TokenCatalog</h3>
<p data-type="description">…</p>
```

Roles select appearance independently of heading level. Choose the HTML heading
for document structure; choose its role for the kind of content. Layout, spacing,
and colors stay with the consuming site. Don't add local font sizes or variable
axis overrides to a role. Change the brand source when a shared role needs work.

| Use | Role | Scale | Compact → 1920px size |
| --- | --- | --- | --- |
| Page introduction | `page-title` | display | 36 → 80px |
| Standalone editorial feature | `feature-title` | display-large | 40 → 96px |
| Main section | `section-heading` | headline-large | 32 → 60px |
| Article opening | `article-title` | headline-large | 32 → 60px |
| Section within an article | `subsection-heading` | headline-small | 20 → 36px |
| Product card title | `project-title` | card-title | 24 → 28px |
| Product card supporting text | `project-description` | card-description | 14px |
| Dense list heading | `compact-title` | title-small | 16 → 20px |
| Introductory paragraph | `intro` | lead | 16 → 18px |
| Product description, ordinary text | `description` | body | 16px |
| Long-form reading | `prose` | article | 18px |
| Caption, category, supporting detail | `metadata` | caption | 14px |
| Site navigation link | `navigation` | label | 14px |
| Feature panel label | `feature-label` | label-strong | 16px |
| Lindstruct wordmark | `wordmark` | brand | 24 → 30px |

The underlying `headline-medium` step (24 → 48px) is available for a future
intermediate heading role. Applications should use the semantic roles above.
Each role also exposes `--ls-type-<role>-family`, `size`, `weight`, `width`,
`line-height`, `tracking`, and `axes` for consumers that cannot use attributes.

## Reference and adaptations

Measured [Google Design](https://design.google/) and its
[Google Sans Flex article](https://design.google/library/google-sans-flex-font)
on 2026-11-29 at 390, 768, 1440, and 1920 CSS px. The display and heading scale
follows its D1/D2 and H1–H6 structure: Roboto Flex, weight 800, width 120%, with
separate line heights and tracking for each step. At 1440px, the D2 page title is
61.67px, the H1 section heading 48.33px, and the H4 card title 23.83px.

As on the reference, compact sizes hold below 1024px. Above that threshold,
sizes interpolate along the 768–1920px range. Lindstruct caps growth at the
1920px endpoint. Values use rem so they respect the reader's base text size.

Roboto handles paragraphs, captions, navigation, and labels. Ordinary text stays
at 16px on compact screens rather than adopting Google Design's 14.4px homepage
body size. Long-form prose stays at 18px. Wordmark and feature-label roles are
Lindstruct additions; they do not use the expanded heading treatment.

Product cards follow the static Material card reference: regular Roboto titles,
smaller supporting text, and filled button actions. Their title and description
roles are separate from the expanded editorial headings.

Optical sizing follows the rendered font size automatically. Grade is neutral
in both appearances, as on the reference, so type uses the same metrics in light
and dark. There is no appearance-specific font weight or width adjustment.
Forge controls continue to use Forge's own type tokens and the same Roboto file.

For explicit editorial word emphasis, `data-type-treatment="wide"` combines
151% width with Roboto Flex's counter-width axis (`XTRA`) at 603 and 0.16em
tracking. This makes the letterforms and the word spacing visibly broader. It
inherits the parent role's size and weight. The site uses this on “wider”;
ordinary headings remain at 120%. Settings live in `typography.json`, and the
served subset retains `XTRA` from its neutral 468 to 603.

Fonts are self hosted. Full source archives, metadata, licenses, and subset
instructions live in `source/fonts/`; `fonts/` contains only the two production
faces and their licenses. An ordinary consumer needs no runtime typography code.
