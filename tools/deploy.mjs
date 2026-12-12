// deploy.mjs — OASIS's site on Cloudflare Pages (project "oasis-images").
//
//   node tools/deploy.mjs                      a preview: https://preview.oasis.pages.dev
//   node tools/deploy.mjs --production         https://oasis-images.pages.dev (clean trees only: OASIS's and the hub's)
//   ... --skip-build                           send site/ as it is
//
// Direct upload (wrangler, logged in). The oasis-fetch relay (functions/oasis-fetch.js) imports OASIS's
// src/oasis-docker.js and MIRAGE's src/oasis-hosts.js: wrangler runs from .deploy/, where functions/ is
// OASIS's and src/ is the site's, the two laid together.
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { mkdirSync, rmSync, cpSync, symlinkSync } from 'node:fs';
import { ROOT, HUB, MIRAGE } from './overlay.mjs';

const PROJECT = 'oasis-images', HOST = 'oasis-images.pages.dev', WRANGLER = 'wrangler@4.151.1', SITE = join(ROOT, 'site'), STAGE = join(ROOT, '.deploy');
const arg = (n) => process.argv.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
const flag = (n) => process.argv.includes(`--${n}`);
const production = flag('production'), branch = production ? 'main' : (arg('branch') ?? 'preview');
const die = (m) => { console.error(`deploy: ${m}`); process.exit(1); };
const run = (cmd, args, cwd = ROOT) => { console.log(`\n$ ${[cmd, ...args].join(' ')}`); const r = spawnSync(cmd, args, { stdio: 'inherit', cwd }); if (r.status !== 0) die(`${cmd} ${args[0] ?? ''} failed`); };
const git = (dir, ...a) => spawnSync('git', ['-C', dir, ...a], { encoding: 'utf8' }).stdout.trim();

const dirty = git(ROOT, 'status', '--porcelain') !== '' || git(HUB, 'status', '--porcelain') !== '';
if (production && dirty) die('production is deployed from clean trees: commit OASIS and the hub first');
if (!flag('skip-build')) run('node', ['tools/site.mjs']);
run('node', [join(MIRAGE, 'tools', 'privacy.mjs'), SITE]);         // nothing of this machine (its home, its user name, a build path in a bundle) is sent

rmSync(STAGE, { recursive: true, force: true });
mkdirSync(STAGE);
cpSync(join(ROOT, 'functions'), join(STAGE, 'functions'), { recursive: true });
symlinkSync(join(SITE, 'src'), join(STAGE, 'src'));
const sha = git(ROOT, 'rev-parse', 'HEAD'), subject = git(ROOT, 'log', '-1', '--format=%s');
run('npx', ['--yes', WRANGLER, 'pages', 'deploy', SITE, `--project-name=${PROJECT}`, `--branch=${branch}`,
  `--commit-hash=${sha}`, `--commit-message=${subject}`, `--commit-dirty=${dirty}`], STAGE);
rmSync(STAGE, { recursive: true, force: true });

const url = production ? `https://${HOST}/` : `https://${branch}.${HOST}/`;
let res = null;
for (let i = 0; i < 10 && !(res && res.status === 200); i++) {
  res = await fetch(url).catch(() => null);
  if (res && res.body) await res.body.cancel().catch(() => {});
  if (!res || res.status !== 200) await new Promise((r) => setTimeout(r, 3000));
}
if (!res || res.status !== 200) die(`${url} answers ${res && res.status}`);
const probe = 'http://archive.debian.org/debian-archive/debian/dists/bo/main/binary-i386/base/ldso_1.8.12-1.deb';
const relay = await fetch(`${url}oasis-fetch?url=${encodeURIComponent(probe)}`).catch(() => null);
if (relay && relay.body) await relay.body.cancel().catch(() => {});
if (!relay || relay.status !== 200) die(`the oasis-fetch relay answers ${relay && relay.status}`);
console.log(`\n${url} is up, and its oasis-fetch relay answers.`);
