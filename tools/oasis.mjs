#!/usr/bin/env node
// oasis.mjs — the `oasis` command: MIRAGE's (vendor/mirage/tools/oasis.mjs), over the hub and OASIS's pages.
//
//   node tools/oasis.mjs list | inspect <image> | pull <image> | run <image> [--window|--terminal] [args...]
//                        | import docker://[i386/]<name>[:tag] | serve [--open|--static] | index [--public|--check]
//
// Reading and running an image is the machine's own work (MIRAGE: src/oasis-layers.js in a page, its
// tools/oasis.mjs in Node), as Docker's engine unpacks an image. OASIS gives it the hub ($OASIS_IMAGES,
// else ../oasis-images) and lays its own pages over MIRAGE's ($OASIS_OVERLAY): `serve` answers / with
// the catalogue, oasis-live.html with OASIS Live.
import { spawn } from 'node:child_process';
import { join } from 'node:path';
import { ROOT, MIRAGE, HUB } from './overlay.mjs';

const p = spawn(process.execPath, [join(MIRAGE, 'tools', 'oasis.mjs'), ...process.argv.slice(2)], {
  stdio: 'inherit', env: { ...process.env, OASIS_IMAGES: process.env.OASIS_IMAGES || HUB, OASIS_OVERLAY: process.env.OASIS_OVERLAY || ROOT },
});
for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => p.kill(s));
p.on('exit', (code, sig) => { process.exitCode = code ?? (sig ? 1 : 0); });
