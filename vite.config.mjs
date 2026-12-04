import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';

const root = import.meta.dirname;
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  publicDir: false,
  build: {
    rollupOptions: {
      input: path.resolve(root, 'index.html')
    }
  },
  plugins: [{
    name: 'copy-site-assets',
    closeBundle() {
      const output = path.join(root, 'dist', 'assets');
      mkdirSync(output, { recursive: true });
      if (!existsSync(path.join(root, 'assets'))) throw new Error('Required assets directory is missing.');
      cpSync(path.join(root, 'assets'), output, {
        recursive: true,
        filter: (source) => path.basename(source) !== 'partials'
      });
      const base = process.env.VITE_BASE_PATH || '/';
      const notFound = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Sōma</title></head>
<body><script>
  const base = ${JSON.stringify(base)};
  const prefix = base.endsWith('/') ? base : base + '/';
  const requested = location.pathname.startsWith(prefix) ? location.pathname.slice(prefix.length) : location.pathname.slice(1);
  sessionStorage.setItem('soma.redirect', '/' + requested + location.search + location.hash);
  location.replace(prefix);
</script></body></html>`;
      const outputRoot = path.join(root, 'dist');
      if (!existsSync(outputRoot)) throw new Error('Vite output directory was not created.');
      writeFileSync(path.join(outputRoot, '404.html'), notFound);
    }
  }]
});
