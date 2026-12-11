// site.mjs — OASIS's site, in site/: the hub's images and OASIS's pages, over the machine that runs them.
//
//   node tools/site.mjs [--origin=https://oasis-images.pages.dev]
//
// MIRAGE's own export comes first (vendor/mirage/tools/site.mjs): its machines (machines.html, dos.html),
// src/, PRISM's modules, the FreeDOS disk with its sources. OASIS's pages and modules are laid over it,
// as tools/overlay.mjs lays them for `oasis serve`. oasis/ is the hub's (its files git tracks: a local
// title never leaves this computer), with each image's `prism` layer built and published under its key
// (oasis/layers/<key>), as a registry holds Docker's layers. The catalogue is the home page.
import { mkdirSync, rmSync, readFileSync, writeFileSync, copyFileSync, existsSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { spawnSync } from 'node:child_process';
import { ROOT, MIRAGE, HUB } from './overlay.mjs';

const arg = (n) => process.argv.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
const OUT = join(ROOT, 'site');
const origin = (arg('origin') || 'https://oasis-images.pages.dev').replace(/\/$/, '');
const tracked = (dir) => spawnSync('git', ['-C', dir, 'ls-files', '-z'], { encoding: 'utf8' }).stdout.split('\0').filter(Boolean);
const die = (m) => { console.error(`site: ${m}`); process.exit(1); };

if (!existsSync(join(MIRAGE, 'tools', 'site.mjs'))) die('vendor/mirage is empty -- git submodule update --init --recursive');
if (!existsSync(join(HUB, 'oasis', 'images'))) die(`no hub at ${HUB} -- clone jfrelat-lab/oasis-images beside this checkout, or set OASIS_IMAGES`);

// 1. MIRAGE's export, into site/ (its --out is relative to its root).
const r = spawnSync(process.execPath, ['tools/site.mjs', `--out=${relative(MIRAGE, OUT)}`, `--origin=${origin}`], { cwd: MIRAGE, stdio: 'inherit', env: { ...process.env, OASIS_IMAGES: HUB } });
if (r.status !== 0) die('MIRAGE\'s export failed');

// 2. The hub's oasis/, in place of MIRAGE's copy.
rmSync(join(OUT, 'oasis'), { recursive: true, force: true });
let n = 0;
const put = (rel, data) => { const to = join(OUT, rel); mkdirSync(dirname(to), { recursive: true }); writeFileSync(to, data); n++; };
for (const f of tracked(HUB).filter((f) => f.startsWith('oasis/') && !/\.md$/i.test(f))) put(f, readFileSync(join(HUB, f)));

// 3. OASIS's pages and modules, over MIRAGE's; the catalogue is the home page.
for (const f of tracked(ROOT).filter((f) => /^[^/]+\.html$/.test(f) || f.startsWith('src/'))) put(f, readFileSync(join(ROOT, f)));
copyFileSync(join(ROOT, 'oasis.html'), join(OUT, 'index.html'));

// 4. The `prism` layers of the hub's images, built and published under their keys (src/prism/layer.js).
process.env.OASIS_IMAGES ||= HUB;                                          // MIRAGE's tools/oasis.mjs reads the hub
const { prismBuild } = await import(join(MIRAGE, 'tools', 'oasis.mjs')), { prismKey } = await import(join(MIRAGE, 'src', 'prism', 'layer.js')), { MAX } = await import(join(MIRAGE, 'tools', 'site.mjs'));
for (const img of tracked(HUB).filter((f) => /^oasis\/images\/.+\.json$/.test(f))) {
  for (const l of (({ layers = [], binary = [], source = [] }) => [...layers, ...binary, ...source])(JSON.parse(readFileSync(join(HUB, img), 'utf8')))) {   // both forms' layers
    if (!l.prism) continue;
    const src = existsSync(join(HUB, l.prism)) ? join(HUB, l.prism) : join(MIRAGE, l.prism), source = readFileSync(src), bundle = readFileSync(await prismBuild(l));
    if (bundle.length > MAX) die(`${l.prism}'s bundle is ${bundle.length} bytes, over ${MAX}`);
    put(`oasis/layers/${await prismKey(l, source)}`, bundle);
    if (!existsSync(join(OUT, l.prism))) put(l.prism, source);
  }
}
console.log(`site: OASIS's ${n} files laid over MIRAGE's export -> ${OUT}`);
