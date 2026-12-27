// test.mjs — OASIS's own checks, over the hub beside this checkout ($OASIS_IMAGES) and vendor/mirage.
//
//   node tools/test.mjs [--offline]
//
// Every manifest of the hub is read as `oasis` reads it; the hub's index is the public one; the overlay
// finds MIRAGE's modules from OASIS's; and, unless --offline, an image is built from its remote layer
// (BusyBox from Docker Hub) and runs a command.
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { readFileSync } from 'node:fs';
import { ROOT, HUB } from './overlay.mjs';

const oasis = (...a) => spawnSync(process.execPath, [join(ROOT, 'tools', 'oasis.mjs'), ...a], { encoding: 'utf8', timeout: 300000 });
let failed = 0;
const check = (name, ok, detail = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok || !detail ? '' : `\n     ${detail}`}`); if (!ok) failed++; };

const list = oasis('list');
const names = list.stdout.split('\n').filter(Boolean).map((l) => l.split(/\s+/)[0]);
check(`the hub's manifests list (${names.length})`, list.status === 0 && names.length > 0, list.stderr.trim());
let bad = [];
for (const n of names) { const r = oasis('inspect', n); if (r.status !== 0) bad.push(`${n}: ${r.stderr.trim().split('\n')[0]}`); }
check('every manifest reads', bad.length === 0, bad.slice(0, 5).join('\n     '));
// The shelves, the filters and the search go by the tags: each image has some, one spelling for each.
const tagged = JSON.parse(readFileSync(join(HUB, 'oasis', 'index.json'), 'utf8')), all = [].concat(tagged.images || tagged), spelt = new Map();
const untagged = all.filter((m) => !(m.tags || []).length).map((m) => m.name);
for (const t of all.flatMap((m) => m.tags || [])) { const k = t.toLowerCase().replace(/[\s-]/g, ''); if (!spelt.has(k)) spelt.set(k, new Set()); spelt.get(k).add(t); }
const twice = [...spelt.values()].filter((x) => x.size > 1).map((x) => [...x].join(' / '));
check('every image has tags, each tag one spelling', !untagged.length && !twice.length, [...untagged, ...twice].join(', '));
const before = readFileSync(join(HUB, 'oasis', 'index.json'), 'utf8'), idx = oasis('index', '--check');
check('oasis/index.json is the public index', idx.status === 0, idx.stderr.trim());
check('index --check writes nothing', readFileSync(join(HUB, 'oasis', 'index.json'), 'utf8') === before, 'the hub\'s oasis/index.json changed: git -C <hub> checkout oasis/index.json');
const ov = spawnSync(process.execPath, ['--input-type=module', '-e', `await import(${JSON.stringify(join(ROOT, 'tools', 'overlay.mjs'))}); const m = await import(${JSON.stringify(join(ROOT, 'src', 'oasis-layers.js'))}); console.log(typeof m.buildTree)`], { encoding: 'utf8' });
check('src/oasis-layers.js loads MIRAGE\'s kernel through the overlay', ov.stdout.trim() === 'function', ov.stderr.trim().split('\n').slice(0, 3).join(' '));
if (!process.argv.includes('--offline')) {
  const run = oasis('run', 'linux/docker-busybox', '--terminal', '-c', 'echo hello from $(uname -sm)');
  check('linux/docker-busybox runs a command', /hello from Linux i686/.test(run.stdout), (run.stdout + run.stderr).trim().split('\n').slice(-3).join(' | '));
  // OASIS Live's C examples, compiled and run by their image as the page does it: gcc says nothing, the program its lines.
  const src = readFileSync(join(ROOT, 'src', 'live.js'), 'utf8'), from = src.indexOf('export const EXAMPLES = ') + 24;
  const examples = Object.entries(new Function(`return ${src.slice(from, src.indexOf('\n};\n\nconst STORE', from) + 2)}`)()).filter(([k]) => k.startsWith('c/'));
  const put = (f) => Object.entries(f).map(([n, t]) => `echo ${Buffer.from(t).toString('base64')} | busybox base64 -d > ${n}`).join('; ');
  const cc = oasis('run', 'linux/gcc-1997', '--terminal', '-c', examples.map(([k, e]) => `mkdir -p /tmp/${k}; cd /tmp/${k}; ${put(e.files)}; ${e.run}; echo "${k}: $?"`).join('; ')), out = cc.stdout.replace(/\r/g, '');
  check(`OASIS Live's C examples (${examples.length}) compile and run`, examples.length === 3 && examples.every(([k]) => out.includes(`${k}: 0`)) && /21 34 55 89/.test(out) && /^ +4 {2}the$/m.test(out) && !/warning|error/i.test(out + cc.stderr),
    (out + cc.stderr).trim().split('\n').filter((l) => !l.includes('\x1b')).slice(-6).join(' | '));
}
console.log(failed ? `${failed} failed` : 'all passed');
process.exitCode = failed ? 1 : 0;
