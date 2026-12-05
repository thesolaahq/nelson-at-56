# Where God and Mortals Meet — Prof. Nelson Edewor at 56

A poetic, artistic birthday monograph celebrating **Rev'd Canon Prof. Uyoyou
Nelson Oghenefejiro Edewor** — sculptor, DELSU art historian, and Chairman of
NTM Technologies Limited.

**Live:** https://dev-sugaray.github.io/nelson-at-56/

## What is in here

| Path       | What it is                                                       |
| ---------- | ---------------------------------------------------------------- |
| `index.html`, `assets/` | The **built** site, served by GitHub Pages from this branch |
| `source/`  | The Vite + React source (Google AI Studio export)                 |

GitHub Pages serves this branch directly (`main`, `/`), so the built files must
stay at the repository root. Nothing here needs a server.

## Rebuilding

```bash
cd source
npm install --legacy-peer-deps   # the AI Studio template pins an old esbuild
npm run build                    # writes source/dist
cp -R dist/. ..                  # replace the built site at the repo root
```

The build uses a **relative** base (`VITE_BASE=./`, the default when unset is
`/`, so set it explicitly):

```bash
VITE_BASE=./ npm run build
```

Relative asset paths mean the same build works at
`dev-sugaray.github.io/nelson-at-56/` and at a custom domain such as
`nelson.solaa.app`, with no rebuild.

## Provenance

Generated with Google AI Studio and edited by hand. The portraits, prose and
tributes are the family's own material.
