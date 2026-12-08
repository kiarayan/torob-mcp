# The site, as files

Generated from `../torob-landing-preview.html` and `../torob-mcp-page.html` by
`node scripts/gen-standalone.mjs`. Edit those, then regenerate - do not edit here.

`index.html` is the landing page, `mcp.html` the connect page. Both are one
document each: the styles and the script are inline, and the only files they
need are the four fonts and `og.png`, all in this folder. Font urls were made
relative so the folder opens straight from disk - unzip it and double-click
`index.html`.

The two live numbers on the page (the service version and the GitHub stars) are
fetched from `https://torob-mcp.mmdju3.workers.dev/health` and `api.github.com`,
so they need a network connection; without one the page still renders and shows
a dash.

Served by the project instead? `GET /` answers this same HTML, `/mcp` the other.
