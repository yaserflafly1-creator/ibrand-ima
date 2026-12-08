# iBrand — Najm theme custom code export (2026-12-08)

Snapshot of every piece of custom code that was live on ibrand.com.sa (Salla, Najm theme, version 436370029) on 2026-12-08,
taken from the live pages. Purpose: reference for the move to a custom Twilight theme.

| Path | What it is | Source |
| --- | --- | --- |
| `theme/custom.js` | Theme "Custom JS" field (105 lines) | `cdn.assets.salla.network/themes/customization/1972477543/2087831307/436370029.js` |
| `theme/custom.css` | Theme "Custom CSS" field | same path, `.css` |
| `home/_components.json` | All 118 homepage components: order, id, editor label, visible/hidden, type | Salla design API |
| `home/ready-components.md` / `.json` / `.csv` | Content of the 59 visible ready-made (non-HTML) homepage components: order, device (mobile/desktop/both), images, links, product-slider sources | live homepage |
| `home/component-<id>.html` | Code of the 29 visible "HTML content" components on the homepage | live homepage |
| `landing/landing-custom.js` | Custom JS of the landing pages (restore loader) | `.../customization/1972477543/lp/<page_id>.js` |
| `landing/magazine-1029586759/` | Offers magazine: 15 visible HTML components + `_components.json` (37 components) | live page |
| `landing/branches-1927573594/` | Branches page (single HTML component) | live page |
| `landing/babyjoy-373665518/`, `landing/cetaphil-1930147319/` | Product landing pages (loader only; page body is `bj5/page.html`, `ctp/page.html` in this repo) | live page |
| `worker/ibrand-stories.js` | Cloudflare Worker behind the stories counters and CDN sync | deployed script |

Store-wide scripts live at the repo root and are loaded pinned to a commit:
`boot.js` (loader), `ask/ask.js`, `badges/cards.js`, `stories/stories.js`, `stories/admin.html`, `stories/data.json`.

Not included: code of hidden homepage/landing components (still stored in Salla, hidden not deleted), and scripts that belong to
other projects (smart search widget, complement app, 3D pharmacy).
