# OASIS roadmap

What OASIS is to become, in the order it is planned. What is done is in the git log and the site.

| Item | Size |
|---|---|
| **MIRAGE lighter**: the code that reads and runs an image stays MIRAGE's (as Docker's engine unpacks an image); OASIS uses it and keeps the pages, the relay, the site and the hub. MIRAGE's tests read the hub beside its checkout, its own copies of the manifests and of OASIS Live leave it. | M |
| **`binary` and `source` in one image**: shared `layers`, plus `binary: [...]` and/or `source: [...]` laid over them; `oasis run --from binary\|source`, `?from=` in a page (default: `source` in a page, `binary` headless). The `prism` layer takes a PRISM target (`vendor/prism/targets/<t>.json`, `variant`), its key from PRISM's revision, the target's text, what `describeTarget` reads and the headers its build opened (header.headers, re-hashed on each pull). With PRISM. | M |
| **FreeCiv 2.6.11, published**: server and SDL 2 client compiled by PRISM, its data from files.freeciv.org with its integrity, the bundles published under their keys. | S |
| **DOOM, the first twin**: linuxdoom-1.10 built by gcc 2.7.2 in MIRAGE (`binary`) and compiled by PRISM's targets/doom.json (`source`, x11 through the display), side by side. | S |
| **OASIS Live: languages and projects**. One workshop for every language: a project (written, or loaded from a folder or a zip) is built and run on a host the visitor chooses. A *language* is a profile: its examples and project template, and for each host it can run on, the base image, the build step and the command. A *project* is an OASIS image: the host's image, a layer of its files, its build -- saved in the browser, shared by an address, exported as a manifest, run with `oasis run`. | L |
| -- JavaScript / Node.js: `node` and npm on Linux (today's OASIS Live); TypeScript through `tsc`. | -- |
| -- Python: CPython 3.15 for WASI on Linux; Docker Hub's i386 image. WASI: any WASI `.wasm`. | -- |
| -- C / C++: PRISM to DOS, Linux and X11, Win32, SDL and OpenGL, its emitted JavaScript shown (PRISM's Live C, brought in with PRISM); gcc 2.7.2 in Debian 1.3 on MIRAGE, then DJGPP (DOS) and MinGW (Win32). Both ways side by side: the same project compiled by PRISM and by the period's compiler, a cross-check of each. | -- |
| -- PRISM's hosts, grouped by what the page gives them (PRISM's draft, its exact environments when the workshop starts): a terminal (stdio, kernel, pthread...: a console with stdin, argv, a file tree; loopnet for sockets); Linux/X11 (a canvas fed by the display, PIXFMT 0 or 32, keyboard and mouse); SDL (and sound, started by a gesture); OpenGL (a WebGL2 canvas); DOS 16-bit (Borland, Watcom: EGA/VGA, scan codes, the PIT). Win32 later. Each shows the JavaScript it became; a program whose header says `display` runs with one. | -- |
| -- Later: Ruby (Docker Hub's i386 image), QBasic and Turbo Pascal on DOS, assembly. One profile each. | -- |
| **Run layers published**: a `run` layer's result (gcc building DOOM) published as `prism` layers are, so a page takes it instead of running it. | M |
| **One set of environment modules for MIRAGE and PRISM** (SDL 2, X11, OpenGL, the atomics of a display): shared rather than each project's own. | L |
