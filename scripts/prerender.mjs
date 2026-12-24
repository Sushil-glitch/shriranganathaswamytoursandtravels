// Writes the rendered page into dist/index.html so search engines and slow phones get real content at once.
import { readFile, rm, writeFile } from 'node:fs/promises';

const { render } = await import('../.ssr/entry-server.js');
const file = new URL('../dist/index.html', import.meta.url);
const html = await readFile(file, 'utf8');
const slot = '<div id="root"></div>';
if (!html.includes(slot)) throw new Error('Could not find the root element in dist/index.html');
await writeFile(file, html.replace(slot, () => `<div id="root">${render()}</div>`));
await rm(new URL('../.ssr', import.meta.url), { recursive: true });
console.log('Prerendered dist/index.html');
