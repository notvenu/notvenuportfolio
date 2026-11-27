# notvenu brand kit

The mark is a lime slab with **!V** and a hard offset shadow. A frame in the shadow's colour keeps the lime's edge on any background.

- **!V** is how code writes "not V": **not·venu**. The V's top-left corner joins the "!" so the pair reads as one ligature.
- **N for not:** the V's right arm is steep, so the bang is also the left stem of an N, the V's left arm its diagonal (exactly 60°) and the steep arm its right stem. The V leads; the N is the bonus.
- **The offset shadow** says not the usual: a little bolder than it needs to be.
- **The wordmark's v** is the mark's V, redrawn at x-height, so the name and the symbol share one letter.

## Which file do I use?

Short on time? Open **`usage/`**: ready-to-upload images named by platform (LinkedIn, GitHub, X, YouTube, WhatsApp and more), circle and square logos, banners, favicons and share cards, with an index in `usage/README.md`. The table below covers the master files.


| Need | File |
| --- | --- |
| Website header, letterhead, invoices, proposals | `lockup/horizontal-on-light.pdf` (print) or `.png` (screen) |
| Same, on a dark background | `lockup/horizontal-on-dark.pdf` / `.png` |
| Square spaces: posters, slide title, sticker | `lockup/stacked-on-light` or `stacked-on-dark` |
| Name only, no icon | `lockup/wordmark-on-light` |
| Profile picture: LinkedIn, GitHub, WhatsApp Business, Google Business, X | `png/avatar-light-1024.png`, `avatar-dark-1024.png` or `avatar-lime-1024.png` |
| App icon, home-screen icon, store listing | `svg/app-icon-light.svg` / `app-icon-dark.svg`, or `png/app-icon-*-{180,192,512,1024}.png` |
| The mark alone, transparent background | `svg/mark.svg` (light bg) · `mark-on-dark.svg` (dark bg) · `mark-on-lime.svg` (lime or colour bg) |
| Favicon / small sizes | `png/mark-{16,32,48}.png`. It is the same mark at every size, so there is no small cut. The site's `app/icon.svg` switches the shadow colour for dark browser tabs |
| One-colour print: rubber stamp, engraving, embroidery | `svg/mark-mono-black.svg`, `svg/mark-mono-white.svg` |

Prefer **SVG** (web, design tools) and **PDF** (printers): they're vectors and scale to any size. Use **PNG** only where vectors aren't accepted.

## Colours

| | Hex | RGB | Use |
| --- | --- | --- | --- |
| Ink | `#0d0d0d` | 13 13 13 | Type in the mark, shadow on light backgrounds, text |
| Lime | `#d4ff3f` | 212 255 63 | The slab. Never for text on white |
| Paper | `#fafaf7` | 250 250 247 | Backgrounds; the shadow on dark backgrounds |
| Blue | `#2348ff` | 35 72 255 | Links and actions on the website |

## Type

**Bricolage Grotesque**, Bold (700), letter-spacing −4%, for the wordmark and headings. Free on Google Fonts.

## Rules

- **Pick the version for the background:** `mark` on light, `mark-on-dark` on dark (its shadow turns white so it doesn't vanish), `mark-on-lime` on lime or other colours.
- **Clear space:** keep empty space around the mark at least the width of the bang (about 1/8 of the mark).
- **Minimum size:** 16 px on screen / 6 mm in print; horizontal lockup 100 px / 25 mm wide.
- **Don't** stretch, rotate, change the shadow's direction or offset, recolour outside the palette, or add effects.

## Source

The shapes live in `components/brand.tsx` (64-unit grid; `LogoMark`'s `size` is the mark's real width) and `app/icon.svg`. Change them there first, then regenerate these files from the same shapes.
