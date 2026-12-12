// Keep the gallery available in studio builds. Only ship the chosen hero.
import {execFileSync} from 'node:child_process';
import {existsSync} from 'node:fs';
process.env.REDLAND_RELEASE = '1';
execFileSync(process.execPath,['scripts/check-contrast.mjs'],{stdio:'inherit'});
execFileSync(process.execPath,['node_modules/astro/bin/astro.mjs','build'],{stdio:'inherit'});
if (existsSync('dist/prototypes/index.html')) throw Error('Prototype gallery included in release');
execFileSync(process.execPath,['scripts/check-schema.mjs'],{stdio:'inherit'});
