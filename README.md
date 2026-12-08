# Nobody — Open Source (docs site)

The documentation and showcase site for **Nobody — Open Source**, home of
[@nobody-os/react-native-background-geolocation](https://github.com/pakeku/react-native-background-geolocation)
and friends. Built with [Docusaurus](https://docusaurus.io/).

The library docs in `docs/` are drawn from the library's own README, which
remains the source of truth.

## Local development

```sh
npm install
npm start        # dev server
npm run build    # production build into build/
npm run serve    # serve the production build locally
```

## Deployment

Not deployed yet. The plan is GitHub Pages with the custom domain
`docs.nobody-os.com` (the `url` in `docusaurus.config.ts` already points
there). Until DNS and Pages are set up, the site is developed and verified
locally with `npm run build`.
