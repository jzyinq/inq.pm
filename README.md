# inq.pm

The source of [inq.pm](https://inq.pm): a small retro desktop that shows my projects. Each project is an
icon that opens in its own window.

It is plain HTML, CSS and JavaScript with no dependencies and no build step.

| File | What it holds |
|---|---|
| `site/index.html` | The desktop, the pixel icons and the text of every window |
| `site/app.js` | The window manager |
| `site/piko.js` | Piko, the desktop dog |
| `site/style.css` | The look: colours, bevels, windows |
| `site/_headers` | Security and cache headers for Cloudflare Pages |

## Development

```sh
make serve            # http://localhost:8000, also reachable from a phone on the same network
make serve PORT=9000
```

To add a project, add its icon, a desktop and start menu entry, and a `<template id="w-...">` window in
`site/index.html`.

## Deployment

Pushing a change in `site/` to `master` deploys it to Cloudflare Pages
(`.github/workflows/site.yml`). Other branches get a preview URL. The site has no versions or releases.

## License

[MIT](LICENSE). The fonts in `site/fonts/` have their own licenses: Geist is under the SIL Open Font
License 1.1, Roboto Slab under the Apache License 2.0.
