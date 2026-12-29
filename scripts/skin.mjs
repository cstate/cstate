// Make a skin, and check one before you share it.
//   node themes/cstate/scripts/skin.mjs new <id> ["Your name"]   makes themes/cstate-skin-<id>/
//   node themes/cstate/scripts/skin.mjs check <folder>           reads the files, builds a page with the skin and measures its contrast
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';

const theme = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), themes = path.dirname(theme);
const [command, target, author] = process.argv.slice(2);
const stop = text => { console.error(text); process.exit(1); };
const relative = file => path.relative(process.cwd(), file) || '.';

if (command === 'new' && target) create(target);
else if (command === 'check' && target) check(path.resolve(target));
else stop('Usage:\n  skin.mjs new <id> ["Your name"]\n  skin.mjs check <folder>');

function create(id) {
  if (!/^[a-z][a-z0-9-]{1,30}$/.test(id)) stop('An id has 2 to 31 characters: small letters, digits and hyphens. It starts with a letter.');
  if (fs.existsSync(path.join(theme, 'data/skins', `${id}.yml`)) || ['kit', 'my-skin'].includes(id)) stop(`cState already uses the name "${id}". Choose another one.`);
  const folder = path.join(themes, `cstate-skin-${id}`);
  if (fs.existsSync(folder)) stop(`${relative(folder)} already exists. Nothing changed.`);
  const name = id.split('-').map(word => word[0].toUpperCase() + word.slice(1)).join(' '), person = author || 'Your name';
  fs.cpSync(path.join(theme, 'skin-starter'), folder, { recursive: true });
  fs.renameSync(path.join(folder, 'data/skins/my-skin.yml'), path.join(folder, 'data/skins', `${id}.yml`));
  fs.renameSync(path.join(folder, 'layouts/partials/skins/my-skin'), path.join(folder, 'layouts/partials/skins', id));
  for (const file of fs.readdirSync(folder, { recursive: true })) {
    const full = path.join(folder, file); if (!fs.statSync(full).isFile()) continue;
    fs.writeFileSync(full, fs.readFileSync(full, 'utf8').replaceAll('my-skin', id).replaceAll('My skin', name).replace('author: Your name', () => `author: ${JSON.stringify(person)}`).replace('YEAR AUTHOR', () => `${new Date().getFullYear()} ${person}`));
  }
  console.log(`${relative(folder)} is ready.\n\n1. In config.yml of your site:\n\n   theme: [cstate-skin-${id}, ${path.basename(theme)}]\n   params:\n     skin: ${id}\n\n2. Run: hugo server\n3. Edit: ${relative(path.join(folder, 'layouts/partials/skins', id, 'skin.css.html'))}`);
}

function check(folder) {
  const problems = [], notes = [], read = file => fs.readFileSync(path.join(folder, file), 'utf8');
  const cards = fs.existsSync(path.join(folder, 'data/skins')) ? fs.readdirSync(path.join(folder, 'data/skins')).filter(file => file.endsWith('.yml')) : [];
  if (cards.length !== 1) stop(`${relative(folder)}/data/skins/ needs one file, <id>.yml. It has ${cards.length}.`);
  const id = cards[0].slice(0, -4), css = `layouts/partials/skins/${id}/skin.css.html`;
  if (!fs.existsSync(path.join(folder, css))) stop(`${relative(folder)}/${css} is missing.`);

  // The card
  const card = Object.fromEntries([...read(`data/skins/${id}.yml`).matchAll(/^(\w+): *(.+)$/gm)].map(([, key, value]) => [key, value.replace(/^(["'])(.*)\1$/, '$2').trim()]));
  for (const key of ['name', 'summary', 'author', 'license', 'swatch']) if (!card[key]) problems.push(`data/skins/${id}.yml has no "${key}".`);
  if ((card.summary || '').length > 80) problems.push(`The summary has ${card.summary.length} characters. The list has room for 80.`);
  if (card.author === 'Your name') problems.push('Put your name in "author".');
  if (!fs.readdirSync(folder).some(file => /^licen[sc]e/i.test(file))) problems.push('There is no LICENSE file.');

  // Files. A status page must open when another service is down, so a skin loads nothing from other sites.
  const parts = ['layouts', 'assets', 'static'].flatMap(root => fs.existsSync(path.join(folder, root)) ? fs.readdirSync(path.join(folder, root), { recursive: true }).map(file => path.join(root, file)) : []).filter(file => fs.statSync(path.join(folder, file)).isFile());
  for (const file of parts.filter(file => /\.(html|css|js|mjs|svg)$/.test(file))) {
    const text = read(file);
    if (/(?:@import|url\(|src=|<link[^>]+href=)\s*["'(]*\s*(?:https?:)?\/\//i.test(text)) problems.push(`${file} loads something from another site.`);
    if (/<script|\.(js|mjs)$/i.test(text) || /\.m?js$/.test(file)) notes.push(`${file} has a script. Say in the README what it does.`);
  }
  for (const file of parts.filter(file => file.startsWith(`layouts${path.sep}`) && !file.startsWith(path.join('layouts/partials/skins', id)))) problems.push(`${file} is outside layouts/partials/skins/${id}/, so it changes every page of cState.`);

  // Contrast, in light and dark
  const kit = tokens(fs.readFileSync(path.join(theme, 'layouts/partials/skins/kit/core.css.html'), 'utf8')), own = tokens(read(css));
  const pairs = [['ink', 'bg', 4.5], ['ink', 'surface', 4.5], ['muted', 'bg', 4.5], ['muted', 'surface', 4.5], ['on-accent', 'accent', 4.5], ...['ok', 'disrupted', 'down', 'notice'].map(state => [state, 'surface', 3])];
  for (const [mode, scheme] of ['light', 'dark'].entries()) for (const [front, back, least] of pairs) {
    const colours = [front, back].map(name => colour({ ...kit, ...own }, `--k-${name}`, mode));
    if (colours.includes(null)) { notes.push(`--k-${front} on --k-${back} (${scheme}) is not a hex colour, so nobody measured it.`); continue; }
    const ratio = contrast(...colours);
    if (ratio < least) problems.push(`--k-${front} on --k-${back} (${scheme}) has a contrast of ${ratio.toFixed(1)}. It needs ${least}.`);
  }

  // A page with this skin
  if (path.dirname(folder) !== themes) problems.push(`Put the folder beside ${path.basename(theme)}, in ${relative(themes)}. Hugo finds both there.`);
  else {
    const output = fs.mkdtempSync(path.join(os.tmpdir(), 'cstate-skin-')), config = path.join(output, 'skin.yml');
    fs.writeFileSync(config, `params:\n  skin: ${id}\n`);
    try {
      const log = execFileSync(process.env.HUGO_BINARY || 'hugo', ['--source', path.join(theme, 'exampleSite'), '--themesDir', themes, '--theme', `${path.basename(folder)},${path.basename(theme)}`, '--config', `${path.join(theme, 'exampleSite/config.yml')},${config}`, '--destination', path.join(output, 'site'), '--noBuildLock'], { encoding: 'utf8', stdio: 'pipe', timeout: 120000 });
      if (/There is no skin/.test(log) || !new RegExp(`<body[^>]*skin-${id} kit`).test(fs.readFileSync(path.join(output, 'site/index.html'), 'utf8'))) problems.push('Hugo built the page without this skin.');
    } catch (error) { problems.push(`Hugo could not build a page:\n${error.code === 'ENOENT' ? 'Hugo is not installed.' : error.stderr || error.message}`); }
    fs.rmSync(output, { recursive: true, force: true });
  }

  for (const note of [...new Set(notes)]) console.log(`Note: ${note}`);
  if (problems.length) stop(`${card.name || id} is not ready:\n- ${problems.join('\n- ')}`);
  console.log(`${card.name} is ready to share. For the list on cstate.app, add this to community-skins.json:\n\n${JSON.stringify({ id, name: card.name, summary: card.summary, author: card.author, swatch: card.swatch.match(/#[0-9a-f]{3,8}/gi), repo: `https://github.com/<you>/${path.basename(folder)}`, demo: 'https://<a page with this skin>' }, null, 2)}`);
}

function tokens(css) { const all = {}; for (const [, name, value] of (css.match(/:root\s*{([^}]*)}/)?.[1] || '').matchAll(/(--[\w-]+):\s*([^;]+);/g)) all[name] = value.trim(); return all; }
function colour(all, name, mode, depth = 0) {
  let value = all[name]; if (!value || depth > 8) return null;
  const both = value.match(/^light-dark\((.+?|var\(.+?\)),\s*([^,]+)\)$/); if (both) value = both[mode + 1].trim();
  const other = value.match(/^var\((--[\w-]+)\)$/); if (other) return colour(all, other[1], mode, depth + 1);
  const hex = value.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1]; if (!hex) return null;
  return (hex.length === 3 ? [...hex].map(digit => digit + digit) : hex.match(/../g)).map(part => parseInt(part, 16) / 255);
}
function contrast(a, b) {
  const [high, low] = [a, b].map(rgb => rgb.map(part => part <= .04045 ? part / 12.92 : ((part + .055) / 1.055) ** 2.4)).map(([r, g, b]) => .2126 * r + .7152 * g + .0722 * b).sort((x, y) => y - x);
  return (high + .05) / (low + .05);
}
