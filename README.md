# OASIS

OASIS images are recipes for the software of the period PC: DOS games, Linux user spaces, Win32 programs, Docker Hub's official images, C programs compiled by PRISM. An image says where each layer comes from (a URL, a Debian package, a zip on an archive, a Docker image, a C source) and how to start it; nothing is stored but the recipe. The format is [docs/OASIS.md](docs/OASIS.md).

This repository is the tool and the pages. The images are in [jfrelat-lab/oasis-images](https://github.com/jfrelat-lab/oasis-images), the hub, and the machine that runs them is [MIRAGE](https://github.com/jfrelat-lab/mirage-x86) (x86 in JavaScript), with [PRISM](https://github.com/jfrelat-lab/prism) inside it, at `vendor/mirage`.

```bash
git clone --recursive https://github.com/jfrelat-lab/oasis
git clone https://github.com/jfrelat-lab/oasis-images
node oasis/tools/oasis.mjs list
node oasis/tools/oasis.mjs run linux/docker-busybox --terminal
node oasis/tools/oasis.mjs serve --open
```

The images are read from `../oasis-images`, or from `$OASIS_IMAGES`. The layers fetched are kept in `~/.cache/oasis`, or in `$OASIS_CACHE`.

## How it fits together

OASIS's files are laid over MIRAGE's ([tools/overlay.mjs](tools/overlay.mjs)). A path is OASIS's own file if OASIS has one, else the hub's (`oasis/...`), else MIRAGE's. The pages are served that way, so `src/oasis-layers.js` imports MIRAGE's kernel as `./linux.js`, the same module MIRAGE's own pages load. Node resolves imports the same way.

MIT licence. Each image's program comes under its own licence, named in its manifest.
