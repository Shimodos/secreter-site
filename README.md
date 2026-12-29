# secreter-site

The landing page and the privacy policy of **Secreter**, an encrypted scanner for personal documents (Android and iOS). English at the root, Ukrainian under `/uk/`, Russian under `/ru/`.

Built with [Astro](https://astro.build), plain CSS, no client framework. The card on the page is drawn in HTML: there are no screenshots and no real documents.

    npm install
    npm run dev        # http://localhost:4321
    npm run build      # into dist/

Astro 7 wants Node 22 or later.

- Every text is in `src/i18n.ts`; English defines the shape, and TypeScript marks a language that misses a key (the build itself does not check types). Nothing there may promise more than the app does.
- `pwsh tools/make_og.ps1` redraws `public/og.png`.
- `astro.config.mjs` names `https://secreter.app` as the address. The domain is not bought yet; under another address change `site`, and add `base` if the site does not sit at the root.

Not published anywhere yet.
