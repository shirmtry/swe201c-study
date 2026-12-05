// Static server embedded into the SWE201C Study .exe (Node SEA).
// Serves the "web" folder next to the executable and opens the browser.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { exec } = require('node:child_process');

const args = process.argv.slice(2);
const noOpen = args.includes('--no-open');
const portFlag = args.find((a) => /^--port=\d+$/.test(a) || /^\d+$/.test(a));
const wantedPort = portFlag ? Number(portFlag.replace('--port=', '')) : 0;

const exeDir = path.dirname(process.execPath);
const here = typeof __dirname === 'string' ? __dirname : exeDir;
const webDir = [
  process.env.SWE_WEB_DIR,
  path.join(exeDir, 'web'),
  path.join(here, 'web'),
  path.join(here, '..', 'dist'),
].find((dir) => dir && fs.existsSync(path.join(dir, 'index.html')));

if (!webDir) {
  console.error('Khong tim thay thu muc "web" canh file .exe.');
  process.exit(1);
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

const server = http.createServer((req, res) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    res.writeHead(400).end('Bad request');
    return;
  }

  const target = path.join(webDir, pathname);
  const inside = path.resolve(target).startsWith(path.resolve(webDir));
  let file = inside ? target : path.join(webDir, 'index.html');

  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    file = path.join(webDir, 'index.html');
  }

  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
      return;
    }
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
    });
    res.end(data);
  });
});

function openBrowser(url) {
  if (noOpen) return;
  const cmd =
    process.platform === 'win32'
      ? `start "" "${url}"`
      : process.platform === 'darwin'
        ? `open "${url}"`
        : `xdg-open "${url}"`;
  exec(cmd, () => {});
}

let port = wantedPort || 4173;
let tries = 0;

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE' && tries < 30) {
    tries += 1;
    port += 1;
    server.listen(port, '127.0.0.1');
    return;
  }
  console.error('Khong mo duoc cong:', err.message);
  process.exit(1);
});

server.on('listening', () => {
  const url = `http://127.0.0.1:${port}`;
  console.log('SWE201C Study - de thi + dap an');
  console.log(`Dang chay: ${url}`);
  console.log('Dong cua so nay (hoac Ctrl+C) de tat.');
  openBrowser(url);
});

server.listen(port, '127.0.0.1');
