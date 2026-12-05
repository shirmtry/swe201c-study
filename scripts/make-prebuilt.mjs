// Copy the local Vite build into the Vercel Build Output API folder.
// Used by `npm run deploy`: `vercel deploy --prebuilt` ships these files as-is,
// so the deployment can never drift from the build you just tested locally.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('.');
const out = path.join(root, '.vercel', 'output');

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'static'), { recursive: true });
fs.cpSync(path.join(root, 'dist'), path.join(out, 'static'), { recursive: true });
fs.writeFileSync(path.join(out, 'config.json'), JSON.stringify({ version: 3 }, null, 2) + '\n');

const files = fs.readdirSync(path.join(out, 'static'));
console.log('prebuilt output ready:', files.join(', '));
