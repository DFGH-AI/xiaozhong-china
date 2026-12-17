import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const destination = join(root, '_site');
const argument = process.argv[2];
if (!argument) {
  throw new Error('Usage: node scripts/build.mjs https://USERNAME.github.io/REPOSITORY/');
}

const base = new URL(argument);
if (base.protocol !== 'https:' || base.search || base.hash || base.username || base.password) {
  throw new Error('Use an HTTPS site URL without a query, fragment, or credentials.');
}
base.pathname = base.pathname.replace(/\/?$/, '/');

const pages = [];
const escape = (value) => value.replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

async function collectPages(directory = '') {
  for (const entry of await readdir(join(root, directory), { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name.startsWith('_')) continue;

    const relativePath = directory + entry.name;
    if (entry.isDirectory()) {
      if (!directory && ['assets', 'node_modules', 'outputs', 'scripts', 'work'].includes(entry.name)) continue;
      await collectPages(relativePath + '/');
      continue;
    }
    if (!entry.isFile() || entry.name !== 'index.html') continue;

    const source = await readFile(join(root, relativePath), 'utf8');
    if (!source.includes('<!-- site-url -->')) throw new Error('Missing site URL marker in ' + relativePath);
    pages.push({ directory, relativePath, source, url: escape(new URL(directory, base).href) });
  }
}

await collectPages();
await rm(destination, { recursive: true, force: true });
await mkdir(destination, { recursive: true });
await cp(join(root, 'assets'), join(destination, 'assets'), { recursive: true });
for (const { directory, relativePath, source, url } of pages) {
  const metadata = [
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:url" content="${url}">`,
  ];
  const page = source.replace('<!-- site-url -->', () => metadata.join('\n  ')).replace(
    /href="((?:[\w-]+\/|\.\.\/)*)index\.html(?=["#])/g,
    (_, directoryLink) => 'href="' + (directoryLink || './')
  );
  await mkdir(join(destination, directory), { recursive: true });
  await writeFile(join(destination, relativePath), page);
}
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  pages.map(({ url }) => url).sort().map((url) => '  <url><loc>' + url + '</loc></url>').join('\n') +
  '\n</urlset>\n';
await writeFile(join(destination, 'sitemap.xml'), sitemap);
if (base.pathname === '/') {
  await writeFile(join(destination, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: ' +
    new URL('sitemap.xml', base).href + '\n');
}
console.log('Generated sitemap for ' + pages.length + ' pages.');
