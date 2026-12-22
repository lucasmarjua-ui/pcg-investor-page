// Une todo en un solo archivo para enviar a inversores:  node build.mjs
import {readFileSync, writeFileSync} from 'node:fs';
const dir = new URL('.', import.meta.url);
const text = f => readFileSync(new URL(f, dir), 'utf8');
const types = {webp: 'image/webp', png: 'image/png', woff2: 'font/woff2'};
const out = text('index.html')
  .replace('<link rel="stylesheet" href="styles.css">', () => `<style>\n${text('styles.css')}</style>`)
  .replace(/<script src="([^"]+)"><\/script>/g, (_, f) => `<script>\n${text(f)}</script>`)
  .replace(/assets\/([\w-]+\.(webp|png|woff2))/g, (_, f, e) => `data:${types[e]};base64,${readFileSync(new URL('assets/' + f, dir)).toString('base64')}`);
const name = 'investing-in-britains-places.html';
writeFileSync(new URL(name, dir), out);
console.log(name, (out.length / 1e6).toFixed(2) + ' MB');
