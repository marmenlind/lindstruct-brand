# Font sources

Full, unmodified Google Fonts sources and OFL licenses are retained in
`roboto-flex/` and `google-sans-flex/`. The latter was used in an earlier site
comparison and is retained for future work; it is not shipped by the current
typography system. `noto-sans/` preserves the earlier reference font and license.

The Roboto Flex web subset is generated from `roboto-flex/RobotoFlex.ttf` with
`python scripts/subset-fonts.py` (Python fonttools and brotli required). It keeps
Latin, Swedish characters, and general punctuation; weight 400–800, width
60–151, optical size 14–120, grade −50–0, and counter width (`XTRA`) 468–603.
Unused axes are pinned to their
defaults. Complete sources remain available for additional scripts and glyphs.

The text face in `fonts/Roboto-latin.woff2` is the existing variable Roboto web
font from TokenCatalog, copied without modification together with its OFL
license. This preserves the existing Forge control typography. Its source in
the sibling repository is `catalog/web/assets/fonts/roboto-latin.woff2`.

Upstream source directories:

- https://github.com/google/fonts/tree/main/ofl/robotoflex
- https://github.com/google/fonts/tree/main/ofl/googlesansflex
