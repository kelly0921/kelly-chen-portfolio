import { fileURLToPath, URL } from 'node:url';
import { access, copyFile, mkdir, readFile } from 'node:fs/promises';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));
const outputRoot = fileURLToPath(new URL('./dist/', import.meta.url));
const hostingConfigPath = fileURLToPath(new URL('./.openai/hosting.json', import.meta.url));

async function copyIfExists(source, destination) {
  try {
    await access(source);
  } catch {
    return;
  }

  await copyFile(source, destination);
}

function sitesStaticAdapter() {
  return {
    name: 'sites-static-adapter',
    apply: 'build',
    async closeBundle() {
      await Promise.all([
        mkdir(`${outputRoot}server`, { recursive: true }),
        mkdir(`${outputRoot}.openai`, { recursive: true }),
      ]);
      await Promise.all([
        copyFile(
          fileURLToPath(new URL('./worker/index.js', import.meta.url)),
          `${outputRoot}server/index.js`,
        ),
        copyIfExists(hostingConfigPath, `${outputRoot}.openai/hosting.json`),
      ]);
    },
  };
}

export default defineConfig({
  plugins: [react(), {
    name: 'portfolio-opening',
    async transformIndexHtml(html) {
      const prototype = await readFile(new URL('./public/lanterns/index.html', import.meta.url), 'utf8');
      const opening = prototype.split('<!-- story:start -->')[1].split('<!-- story:end -->')[0];
      return html.replace('<!-- portfolio-opening -->', opening);
    },
  }, sitesStaticAdapter()],
  cacheDir: 'node_modules/.vite',
  build: {
    outDir: 'dist/client',
    emptyOutDir: true,
  },
  server: {
    fs: {
      allow: [projectRoot],
      strict: true,
    },
  },
  preview: {
    host: '127.0.0.1',
  },
});
