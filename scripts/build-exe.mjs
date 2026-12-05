// Build the quiz app and wrap it in a single Windows .exe (Node SEA + postject).
// Output: desktop/SWE201C-Study.exe  +  desktop/web/ (data + images).
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'desktop');
const webDir = path.join(outDir, 'web');
const exePath = path.join(outDir, 'SWE201C-Study.exe');
const blobPath = path.join(root, 'sea', 'sea-prep.blob');

const run = (cmd, cwd = root) => {
  console.log(`$ ${cmd}`);
  execSync(cmd, { cwd, stdio: 'inherit' });
};

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

run('npm run build');
fs.cpSync(path.join(root, 'dist'), webDir, { recursive: true });

run('node --experimental-sea-config sea/sea-config.json');

const nodeExe = process.execPath;
fs.copyFileSync(nodeExe, exePath);

const postject = path.join(root, 'node_modules', '.bin', process.platform === 'win32' ? 'postject.cmd' : 'postject');
run(
  `"${postject}" "${exePath}" NODE_SEA_BLOB "${blobPath}" --sentinel-fuse NODE_SEA_FUSE_fce680ab2cc467b6e072b8b5df1996b2`,
);

fs.rmSync(blobPath, { force: true });

const mb = (p) => (fs.statSync(p).size / 1024 / 1024).toFixed(1);
console.log(`\nXong: ${exePath} (${mb(exePath)} MB) + ${webDir}`);
