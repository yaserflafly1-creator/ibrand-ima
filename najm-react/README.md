# Najm React migration (20/12/2026)
- Old Najm (twig) theme removed from store → all native sections in version 436370029 render "Error In This View!".
- New draft version: 1731376989 «تنسيق نجم رقم (1)» (Najm React).
- React HTML sections strip <script> and on* handlers. Code runs via `<textarea data-ib-run hidden>` + ib-run.js pasted in the version's custom JS box.
- home/manifest.json = old visible sections in order; home/newids.json = manifest index → new component id.
- Skipped (twig-only CSS): 369248440 menu/icons anim, 822159644 offers styling, 1349431586/575393827 salla-products-slider offers, 66830779, 1928548966, 1020603858.
