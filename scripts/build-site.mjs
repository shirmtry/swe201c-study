// Build the deployed static site:
//   /        SWE201C offline examination (sage/, bank bundled, no network)
//   /study/   the existing solved-exam study app (answers + đề images)
// Both are assembled into dist/ so `vercel deploy --prebuilt` ships exactly what
// was built and tested here, and the standalone .exe serves the same files.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('.');
const tmp = path.join(root, '.tmp');
const examOut = path.join(tmp, 'exam');
const studyOut = path.join(tmp, 'study');
const dist = path.join(root, 'dist');

const run = (cmd, args, env = process.env) => {
  console.log(`$ ${cmd} ${args.join(' ')}`);
  execFileSync(cmd, args, { cwd: root, stdio: 'inherit', env });
};

fs.rmSync(tmp, { recursive: true, force: true });

// 1. Bundled question bank from the synced FE and FE-RE papers.
run(process.execPath, [path.join(root, 'sage', 'scripts', 'build-bank.mjs')]);

const vite = path.join(root, 'node_modules', 'vite', 'bin', 'vite.js');

// 2. Study app under /study/ (assets and data resolve relative to that path).
run(process.execPath, [vite, 'build', '--base=/study/', `--outDir=${studyOut}`, '--emptyOutDir']);

// 3. Offline examination at the root.
run(process.execPath, [vite, 'build', '--config', path.join(root, 'sage', 'web', 'vite.config.ts')], {
  ...process.env,
  WEB_OUT_DIR: examOut,
});

// 4. Assemble the deployable output.
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
fs.cpSync(examOut, dist, { recursive: true });
fs.cpSync(studyOut, path.join(dist, 'study'), { recursive: true });

console.log('site ready: dist (exam at /, study app at /study/)');
