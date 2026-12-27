import fs from 'node:fs';
import path from 'node:path';

const pagesDir = path.resolve('src/pages');
const outDir = path.resolve('build');
const template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf-8');

function getRoutes(dir, base = '') {
  let routes = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = path.posix.join(base, entry.name);
    if (entry.isDirectory()) {
      routes = routes.concat(getRoutes(path.join(dir, entry.name), rel));
    } else if (/^page\.(tsx|ts|jsx|js)$/.test(entry.name)) {
      const route = base === 'index' ? '/' : `/${base.replace(/\/index$/, '')}`;
      routes.push(route);
    }
  }
  return routes;
}

for (const route of getRoutes(pagesDir)) {
  if (route === '/') continue;
  const routeDir = path.join(outDir, route);
  fs.mkdirSync(routeDir, { recursive: true });
  fs.writeFileSync(path.join(routeDir, 'index.html'), template);
}

fs.copyFileSync(path.join(outDir, 'index.html'), path.join(outDir, 'not_found.html'));
