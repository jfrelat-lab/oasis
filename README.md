# OASIS

[![tests](https://github.com/jfrelat-lab/oasis/actions/workflows/test.yml/badge.svg)](https://github.com/jfrelat-lab/oasis/actions/workflows/test.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![Browse the images](https://img.shields.io/badge/%E2%96%B6%20browse-the%20images-00d0a0)](https://oasis-images.pages.dev) [![site](https://img.shields.io/website?url=https%3A%2F%2Foasis-images.pages.dev&label=site)](https://oasis-images.pages.dev) [![Node 26+](https://img.shields.io/badge/node-%E2%89%A526-339933?logo=node.js&logoColor=white)](.github/workflows/test.yml)

### The software of the period PC, as recipes, run in your browser tab.

**An OASIS image stores no program. It is a recipe of a few kilobytes: the world the program needs (DOS, Linux, Win32, Android, or a whole PC to boot), the machine, and layers fetched from where their authors published them: Debian's archive, idgames, Docker Hub, the demoscene's archives. The program runs as it was published, in a browser tab or in a terminal.**

It is a Docker for the PC's software, from the DOS games of the 1990s to GIMP, OpenTTD, an Android game and today's Python, PHP and Node.js. The images are run by [MIRAGE](https://github.com/jfrelat-lab/mirage-x86), an x86 PC in plain JavaScript. C and C++ sources are compiled by [PRISM](https://github.com/jfrelat-lab/prism), a C and C++ compiler that runs in the page. No WebAssembly, no build step, no server beyond a static host and a small relay.

**Try it: [oasis-images.pages.dev](https://oasis-images.pages.dev)**: the images on shelves (games, the scene's intros, applications, systems and languages), filtered by world, kind, sound or a word, each one click away, and any official image of Docker Hub.

<table>
<tr>
<td align="center" width="25%"><a href="https://oasis-images.pages.dev/machines.html?m=win32&run=win32%2Felevated-2009"><img src="https://oasis-images.pages.dev/oasis/thumbs/win32-elevated-2009.png" width="200" alt="Elevated, RGBA and TBC's 4K intro"></a><br><sub><b>Elevated (4K, 2009)</b><br>Win32 · Direct3D 9</sub></td>
<td align="center" width="25%"><a href="https://oasis-images.pages.dev/machines.html?m=linux&run=linux%2Fdoom-1994"><img src="https://oasis-images.pages.dev/oasis/thumbs/linux-doom-1994.png" width="200" alt="Linux DOOM 1.8 for SVGAlib"></a><br><sub><b>Linux DOOM (1994)</b><br>Debian bo · idgames</sub></td>
<td align="center" width="25%"><a href="https://oasis-images.pages.dev/machines.html?m=linux&run=linux%2Fblender-2009"><img src="https://oasis-images.pages.dev/oasis/thumbs/linux-blender-2009.png" width="200" alt="Blender 2.49b from Debian squeeze"></a><br><sub><b>Blender 2.49b (2009)</b><br>Debian squeeze · OpenGL</sub></td>
<td align="center" width="25%"><a href="https://oasis-images.pages.dev/machines.html?m=linux&run=linux%2Foasis-python-3.15"><img src="https://oasis-images.pages.dev/oasis/thumbs/linux-oasis-python-3.15.png" width="200" alt="Python 3.15 for WASI on BusyBox"></a><br><sub><b>Python 3.15</b><br>WASI · BusyBox</sub></td>
</tr>
<tr>
<td align="center" width="25%"><a href="https://oasis-images.pages.dev/machines.html?m=win32&run=win32%2Fwinquake-1997"><img src="https://oasis-images.pages.dev/oasis/thumbs/win32-winquake-1997.png" width="200" alt="WinQuake 1.00"></a><br><sub><b>WinQuake (1997)</b><br>Win32 · DirectDraw</sub></td>
<td align="center" width="25%"><a href="https://oasis-images.pages.dev/machines.html?m=linux&run=linux%2Fmesa-1997"><img src="https://oasis-images.pages.dev/oasis/thumbs/linux-mesa-1997.png" width="200" alt="Mesa 2.2's demos on XFree86 3.3"></a><br><sub><b>Mesa 2.2 (1997)</b><br>XFree86 3.3 · built inside</sub></td>
<td align="center" width="25%"><a href="https://oasis-images.pages.dev/machines.html?m=win32&run=win32%2Fjazz2-1998"><img src="https://oasis-images.pages.dev/oasis/thumbs/win32-jazz2-1998.png" width="200" alt="Jazz Jackrabbit 2 shareware"></a><br><sub><b>Jazz Jackrabbit 2 (1998)</b><br>Win32 · sound</sub></td>
<td align="center" width="25%"><a href="https://oasis-images.pages.dev/#docker"><img src="https://oasis-images.pages.dev/oasis/thumbs/linux-oasis-node.png" width="200" alt="Node.js on BusyBox"></a><br><sub><b>Docker Hub</b><br>any official image</sub></td>
</tr>
</table>

- **A recipe, not an archive.** A manifest names its layers: a Debian package, a tarball on idgames, a zip on scene.org, a Docker image, a C source. Each layer carries the integrity it must have. Nothing of the program is stored here.
- **One image, two places.** `oasis run` starts it in a terminal or a window. The page builds the same tree itself, through a relay that reaches only the hosts images use, and keeps it in the browser's cache.
- **Layers built once, like Docker's.** A `run` layer runs a command inside the image once, for example gcc 2.7.2 building DOOM from its 1997 source. A `prism` layer is a C or C++ program compiled by PRISM and published under its key, so a page fetches it instead of compiling it.
- **Docker Hub's official images**, pulled from its registry with no Docker: `alpine` on MIRAGE's x86-64 CPU, `i386/alpine` on its i386 one.

```
 manifest ─▶ layers fetched from their publishers ─▶ a file tree ─▶ MIRAGE (x86) · PRISM (C, C++) ─▶ your tab
            (checked against their integrity, cached)               (DOS, Linux, Win32, Android in JavaScript)
```

## An image

`linux/doom-1994`, abridged: id's SVGAlib DOOM of 1994 on Debian 1.3's a.out libraries.

```json
{
  "oasis": 1,
  "title": "Linux DOOM 1.8 for SVGAlib (id Software, December 1994)",
  "world": "linux",
  "machine": { "cpu": "686", "mem": 64 },
  "layers": [
    { "deb": "http://archive.debian.org/debian/dists/bo/main/binary-i386/libs/libc4_4.6.27-15.deb" },
    { "deb": "http://archive.debian.org/debian/dists/bo/main/binary-i386/libs/aout-svgalib_1.2.10-5.deb" },
    { "tar": "https://ftp.fu-berlin.de/pc/games/idgames/idstuff/doom/linux/linuxsdoom.tar.gz", "into": "usr/games/doom" },
    { "gz": "https://ftp.fu-berlin.de/pc/games/idgames/idstuff/doom/doom-1.8.wad.gz", "to": "/usr/games/doom/doom1.wad" }
  ],
  "entry": { "run": "/usr/games/doom/linuxsdoom", "cwd": "/usr/games/doom", "console": true },
  "output": "window"
}
```

The format, every layer kind and the rules a manifest follows are in [docs/OASIS.md](docs/OASIS.md).

## What is in the hub

| World | Reaches |
|---|---|
| Linux | Debian 1.3 to 12, XFree86 3.3 and its clients; DOOM and Quake on SVGAlib and X11, Frozen Bubble, SuperTux, The Battle for Wesnoth, OpenTTD, Warzone 2100, OpenArena, Neverball, SuperTuxKart, Freeciv; GIMP 1.2, Blender 2.49, Mesa; the scene's Linux intros; Python for WASI, PHP, Node.js, npm and TypeScript, Docker Hub's images |
| Win32 | WinQuake, GLQuake, Quake II, Jazz Jackrabbit 2, Abuse, OpenTyrian, Craft; the scene's 1K to 64K intros and demos of 2000–2017 on OpenGL and Direct3D 8 and 9, and a 64-bit one of 2026 |
| DOS | games, with EMS, XMS and DOS extenders |
| PC | systems booted whole: FreeDOS, MIRAGE's own Linux, Buildroot, KolibriOS, ETH Oberon; boot sectors: TetrOS, BootChess, BASIC, Forth and LISP |
| Android | Tux Rider: an application's own package, with no Android |

The images are in [jfrelat-lab/oasis-images](https://github.com/jfrelat-lab/oasis-images), the hub. A new image is a pull request there.

## Quick start

```bash
git clone --recursive https://github.com/jfrelat-lab/oasis     # MIRAGE (with PRISM) is a submodule
git clone https://github.com/jfrelat-lab/oasis-images          # the hub, beside it
node oasis/tools/oasis.mjs list                                # the images
node oasis/tools/oasis.mjs run linux/docker-busybox --terminal # a shell, in this terminal
node oasis/tools/oasis.mjs run linux/doom-1994                 # DOOM, in a window of its own
node oasis/tools/oasis.mjs serve --open                        # every image, in the page, at home
node oasis/tools/oasis.mjs import docker://alpine              # an official image of Docker Hub's, as a manifest
```

Node 26. The hub is read from `../oasis-images` or `$OASIS_IMAGES`; the layers fetched are kept in `~/.cache/oasis` or `$OASIS_CACHE`.

## How it fits together

OASIS's files are laid over MIRAGE's ([tools/overlay.mjs](tools/overlay.mjs)): a path is OASIS's own file, else the hub's (`oasis/...`), else MIRAGE's. Pages are served and the site is built that way, and Node resolves imports the same way. So `src/oasis-layers.js` loads MIRAGE's kernel as `./linux.js`, the module MIRAGE's own pages load. The site ([tools/site.mjs](tools/site.mjs)) is MIRAGE's export with OASIS's pages and the hub laid over it, and the hub's `prism` layers published under their keys.

| Repository | Holds |
|---|---|
| [oasis](https://github.com/jfrelat-lab/oasis) (this one) | the format, the `oasis` tool, the pages, the relay, the site |
| [oasis-images](https://github.com/jfrelat-lab/oasis-images) | the manifests, their pictures and small files, the published index |
| [mirage-x86](https://github.com/jfrelat-lab/mirage-x86) | the machine: x86 CPU, DOS, Linux and Win32 in JavaScript |
| [prism](https://github.com/jfrelat-lab/prism) | the C and C++ compiler, and the environments its programs run on (SDL 2, X11, OpenGL) |

## How it is tested

[tools/test.mjs](tools/test.mjs) runs on every push and when the hub changes:
- every manifest of the hub reads as `oasis` reads it, and has its tags;
- the committed index is the public one;
- the overlay loads MIRAGE's kernel;
- BusyBox, pulled from Docker Hub, runs a command.

MIRAGE's own suites run its images headless, pixel for pixel against references ([its TESTING.md](https://github.com/jfrelat-lab/mirage-x86/blob/main/docs/TESTING.md)).

## Third-party software

OASIS holds no program. Every layer is fetched from its publisher and keeps its licence, named in the manifest and in the page's "source & licence". Where the terms are not a free licence (a shareware licence that forbids redistribution), the image says so before it runs. Commercial titles stay on their owner's computer as `local-*.json` and never reach the hub or the site.

## How it was built

OASIS was written with [Claude Code](https://claude.com/claude-code).

## License

[MIT](LICENSE). The licence covers OASIS and its recipes, not the software they fetch.
