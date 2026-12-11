// overlay.mjs — OASIS's files laid over MIRAGE's (vendor/mirage), as a page sees them.
//
// OASIS is the images and their tools; MIRAGE (and PRISM inside it) is the machine that runs them. A page
// served by `oasis serve`, or the site, finds a path in OASIS first, then in the hub of images, then in
// MIRAGE: src/oasis-layers.js's `import './linux.js'` is MIRAGE's kernel, one module, as in MIRAGE's own
// pages. Node resolves the same way once this is imported: a module of OASIS's src/ or tools/ that names a
// file OASIS does not have gets MIRAGE's.
import { registerHooks } from 'node:module';
import { existsSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const MIRAGE = process.env.OASIS_MIRAGE ? resolve(process.env.OASIS_MIRAGE) : join(ROOT, 'vendor', 'mirage');
/** The hub of images (jfrelat-lab/oasis-images): $OASIS_IMAGES, else a checkout beside this one. */
export const HUB = process.env.OASIS_IMAGES ? resolve(process.env.OASIS_IMAGES) : resolve(ROOT, '..', 'oasis-images');
/** Where a page's path is: OASIS's own file, else the hub's (oasis/...), else MIRAGE's. */
export function overlay(rel) {
  for (const base of [ROOT, HUB, MIRAGE]) {
    const p = join(base, rel);
    if ((p === base || p.startsWith(base + sep)) && existsSync(p)) return p;
  }
  return null;
}

registerHooks({
  resolve(specifier, context, next) {
    try { return next(specifier, context); } catch (e) {
      if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e;
      const parent = context.parentURL && context.parentURL.startsWith('file:') ? fileURLToPath(context.parentURL) : null;
      const want = specifier.startsWith('file:') ? fileURLToPath(specifier)
        : specifier.startsWith('/') ? specifier
          : parent && /^\.\.?\//.test(specifier) ? resolve(dirname(parent), specifier) : null;
      if (!want || !want.startsWith(ROOT + sep) || want.startsWith(MIRAGE + sep)) throw e;
      const there = join(MIRAGE, want.slice(ROOT.length + 1));
      if (!existsSync(there)) throw e;
      return next(pathToFileURL(there).href, context);
    }
  },
});
