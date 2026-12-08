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

## Stories and routine packages for the new single-page theme

Two files, pinned to commit `18e93a270bc1108f1a244877d1182628566b359f`:

- `https://cdn.jsdelivr.net/gh/yaserflafly1-creator/ibrand-ima@18e93a270bc1108f1a244877d1182628566b359f/stories/stories.js`
- `https://cdn.jsdelivr.net/gh/yaserflafly1-creator/ibrand-ima@18e93a270bc1108f1a244877d1182628566b359f/pkg/packages.js`

```js
// inside a React component, after the script has loaded
useEffect(() => {
  const off = window.ibStories.mount(ref.current);          // or window.ibPkg.mount(ref.current)
  return off;                                               // cleanup: removes DOM, <body> overlays, listeners, timers
}, []);
```

- `mount(el, {history:true})` is optional: for stories it lets the back button close the viewer (history.pushState); for packages it keeps the `#pkg-<key>` deep link (history.replaceState, existing state preserved). Off by default when the theme calls `mount(el)`.
- Calling `mount` again on the same element returns the same cleanup. `unmount(el)` does the same as the returned function.
- Packages are one instance at a time: mounting on a second element unmounts the first.
- Fallback without calling mount: an element with id `ib-stories` / `ib-pkg-mount` is mounted on load and re-mounted after page changes
  (`salla.event.on('route::changed')`, `popstate`, wrapped `history.pushState/replaceState`; once per URL; waits up to 4 s for the element).
- No dependency on `body.index`, `[component-name="html-content"]` or any theme class. Uses `salla.api.product.fetch`, `salla.cart.addItem` and `<i class="sicon-sar">`.
- Package data (names, product ids, end dates) is duplicated: the R array in `pkg/packages.js` and the Najm homepage/magazine components. Until the move, a change must be made in both.
- Tested locally with a mocked Salla SDK and simulated navigation only. Not tested on the new theme.
