import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, sep, extname } from 'node:path';

const root = fileURLToPath(new URL('../dist/',import.meta.url));
const port = Number(process.argv[2] || 4173);
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml'};

createServer(async (request,response) => {
  try {
    const path = decodeURIComponent(new URL(request.url,'http://localhost').pathname);
    const filename = resolve(root,`.${path === '/' ? '/index.html' : path}`);
    if (!filename.startsWith(resolve(root)+sep)) throw new Error('Path outside the site');
    const contents = await readFile(filename);
    response.writeHead(200,{'Content-Type':types[extname(filename)] ?? 'application/octet-stream','Cache-Control':'no-store'});
    response.end(request.method === 'HEAD' ? undefined : contents);
  } catch {
    response.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});
    response.end('Not found');
  }
}).listen(port,'127.0.0.1',() => console.log(`Local: http://127.0.0.1:${port}/`));

