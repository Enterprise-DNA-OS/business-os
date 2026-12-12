#!/usr/bin/env node
// business-os: pick an industry, get a working business system you run from Claude Code.
//
//   npx github:Enterprise-DNA-OS/business-os list
//   npx github:Enterprise-DNA-OS/business-os new dealership ./my-dealership
//   npm run demo -- dealership        (inside a clone of this repo)
//   npm test                          (every pack's own smoke test)
import { cpSync, existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PACKS = path.join(ROOT, 'packs');
const NPM = process.platform === 'win32' ? 'npm.cmd' : 'npm';

function packs() {
  return readdirSync(PACKS, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(path.join(PACKS, d.name, 'package.json')))
    .map((d) => {
      const dir = path.join(PACKS, d.name);
      const pkg = JSON.parse(readFileSync(path.join(dir, 'package.json'), 'utf8'));
      const readme = readFileSync(path.join(dir, 'README.md'), 'utf8');
      const title = (readme.match(/<h1[^>]*>([^<]+)<\/h1>/) || readme.match(/^#\s+(.+)$/m) || [, d.name])[1].trim();
      return { name: d.name, dir, title, description: pkg.description || '' };
    });
}

function find(name) {
  const all = packs();
  const hit = all.find((p) => p.name === name);
  if (!hit) {
    console.error(`No pack called "${name}". Run "business-os list" to see them.`);
    process.exit(1);
  }
  return hit;
}

function run(cmd, args, cwd) {
  const r = spawnSync(cmd, args, { cwd, stdio: 'inherit', shell: process.platform === 'win32' });
  return r.status === 0;
}

const [cmd = 'help', a1, a2] = process.argv.slice(2);

if (cmd === 'list') {
  const all = packs();
  const w = Math.max(...all.map((p) => p.name.length));
  console.log(`\n${all.length} packs. Each one is a database and a set of Claude Code commands.\n`);
  for (const p of all) console.log(`  ${p.name.padEnd(w)}  ${p.description.replace(/^The open-source /, '').replace(/ that is just a database and Claude Code\.?$/, '')}`);
  console.log(`\nStart one:  npx github:Enterprise-DNA-OS/business-os new <pack> [folder]\n`);
} else if (cmd === 'new') {
  if (!a1) { console.error('Usage: business-os new <pack> [folder]'); process.exit(1); }
  const p = find(a1);
  const dest = path.resolve(a2 || p.name);
  if (existsSync(dest) && readdirSync(dest).length) { console.error(`${dest} is not empty. Pick a new folder.`); process.exit(1); }
  // Test the path inside the pack only: under npx the pack itself sits in a node_modules folder.
  cpSync(p.dir, dest, { recursive: true, filter: (src) => !/(^|[\\/])(node_modules|\.data)([\\/]|$)/.test(path.relative(p.dir, src)) });
  // npm strips .gitignore files from installed packages, so put one back.
  const gi = path.join(dest, '.gitignore');
  if (!existsSync(gi)) writeFileSync(gi, 'node_modules/\n.data/\n.env\n.env.local\n');
  // The pack becomes its own project: its own name, its own git history.
  const pkgFile = path.join(dest, 'package.json');
  const pkg = JSON.parse(readFileSync(pkgFile, 'utf8'));
  pkg.name = path.basename(dest).toLowerCase().replace(/[^a-z0-9-]/g, '-');
  writeFileSync(pkgFile, JSON.stringify(pkg, null, 2) + '\n');
  console.log(`\nCopied ${p.title} to ${dest}. Installing ...`);
  const ok = run(NPM, ['install', '--no-audit', '--no-fund'], dest)
    && run(NPM, ['run', 'migrate'], dest)
    && run(NPM, ['run', 'seed'], dest);
  if (!ok) { console.error('\nSetup stopped. Fix the error above, then run "npm run migrate && npm run seed" in that folder.'); process.exit(1); }
  run('git', ['init', '-q'], dest);
  console.log(`\nReady. Sample data is loaded so you can try it straight away.\n\n  cd ${path.relative(process.cwd(), dest) || '.'}\n  claude\n\nThen ask it something, or type / to see the commands. Read README.md to load your own data.\n`);
} else if (cmd === 'demo') {
  if (!a1) { console.error('Usage: npm run demo -- <pack>'); process.exit(1); }
  const p = find(a1);
  process.exit(run(NPM, ['run', 'demo'], p.dir) ? 0 : 1);
} else if (cmd === 'test') {
  const all = a1 ? [find(a1)] : packs();
  const failed = [];
  for (const p of all) {
    console.log(`\n=== ${p.name} ===`);
    if (!run(NPM, ['test'], p.dir)) failed.push(p.name);
  }
  console.log(`\n${all.length - failed.length} of ${all.length} packs pass.${failed.length ? ' Failed: ' + failed.join(', ') : ''}`);
  process.exit(failed.length ? 1 : 0);
} else {
  console.log(`business-os: open-source business systems that are just a database and Claude Code.

  list                  every pack
  new <pack> [folder]   copy a pack into its own folder, install it, load sample data
  demo <pack>           run a pack's demo inside this repo
  test [pack]           run every pack's smoke test (or one)`);
}
