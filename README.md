# peterh3g.github.io

The **deployed build output** of my personal site, [peterh3g.github.io](https://peterh3g.github.io),
served directly by GitHub Pages. The source lives in the
[github-pages](https://github.com/PeterH3G/github-pages) repo (Nuxt 4 + Nuxt Content);
everything here — `index.html`, `assets/`, `particles.json` — is what `npm run generate`
produces there, copied in whole.

So: never hand-edit this repo. Change the source, rebuild, copy `.output/public/` in
(keeping `.git` intact), push.

One caveat: the Jekyll opt-out file is misspelled — `.nojeckyll` instead of `.nojekyll`.
GitHub Pages only honors the exact spelling, so this file does nothing today. Harmless in
practice (nothing here starts with `_`, the only thing Jekyll would have dropped), but it
should be renamed while the thought is fresh.