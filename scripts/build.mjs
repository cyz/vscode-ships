import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { release } from '../src/data/index.mjs';
import { validateRelease } from '../src/data/validate.mjs';
import { renderPage } from '../src/templates/page.mjs';

const root = new URL('../', import.meta.url);
const argumentsList = process.argv.slice(2);
if (argumentsList.length > 1 || (argumentsList.length === 1 && argumentsList[0] !== '--check')) {
  throw new Error('Usage: node scripts/build.mjs [--check]');
}
const checking = argumentsList[0] === '--check';

async function read(path) {
  try {
    return await readFile(new URL(path, root), 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

async function styles() {
  const parts = await Promise.all(['theme.css', 'base.css', 'responsive.css'].map(file => read(`src/styles/${file}`)));
  if (parts.some(part => part === null)) throw new Error('A stylesheet is missing from src/styles.');
  return `/* Generated from src/styles; run npm run build. */\n${parts.join('\n')}`;
}

async function main() {
  validateRelease(release);
  const [viewportScript, themeScript] = await Promise.all([
    read('src/scripts/viewport.js'),
    read('src/scripts/theme.js'),
  ]);
  if (viewportScript === null) throw new Error('The viewport script is missing from src/scripts.');
  if (themeScript === null) throw new Error('The theme script is missing from src/scripts.');
  const outputs = new Map([
    ['index.html', renderPage(release, viewportScript, themeScript)],
    ['assets/styles.css', await styles()],
  ]);
  const stale = [];
  for (const [path, output] of outputs) {
    if (await read(path) === output) continue;
    if (checking) {
      stale.push(path);
    } else {
      const destination = new URL(path, root);
      await mkdir(new URL('./', destination), { recursive: true });
      await writeFile(destination, output);
      console.log(`Generated ${path}`);
    }
  }
  if (stale.length) throw new Error(`Generated files are out of date: ${stale.join(', ')}. Run npm run build.`);
  if (checking) console.log('Release data and generated files are up to date.');
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
