import { fileURLToPath, URL } from 'node:url';
import { access, copyFile, mkdir, readFile } from 'node:fs/promises';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));
const outputRoot = fileURLToPath(new URL('./dist/', import.meta.url));
const hostingConfigPath = fileURLToPath(new URL('./.openai/hosting.json', import.meta.url));

// The first response carries small, complete paintings. Even a fast swipe can
// reach the last chapter before the full-size images arrive on a slow connection.
async function portfolioOpening(html) {
  const story = await readFile(new URL('./public/lanterns/index.html', import.meta.url), 'utf8');
  const markup = story.split('<!-- story:start -->')[1].split('<!-- story:end -->')[0];
  const previews = {};
  const names = ['lantern', 'figure', 'release', 'graduation', 'nyc', 'building', 'speaking', 'community', 'community-canopy'];
  await Promise.all(names.map(async name => {
    const file = new URL(`./src/lantern-previews/${name}.webp`, import.meta.url);
    previews[name] = 'data:image/webp;base64,' + await readFile(file, 'base64');
  }));
  const mask = await readFile(new URL('./public/lanterns/roadmap/release-matte.svg', import.meta.url), 'base64');
  const opening = markup.replace(/src="(\/lanterns\/roadmap\/(panoramas\/)?([\w-]+)\.webp)"/g,
    (match, url, panorama, name) => {
      const preview = panorama ? name : name === 'near-lantern' ? 'lantern' : 'figure';
      return `src="${previews[preview]}" data-full-src="${url}"`;
    });
  const styles = `<style>.journey {
    --opening-paper: url("${previews.lantern}");
    --figure-mask: url("data:image/svg+xml;base64,${mask}");
    --sleeves-mask: url("data:image/svg+xml;base64,${mask}#sleeves");
    --speaker-sky: url("${previews.speaking}");
    --tree-sky: url("${previews['community-canopy']}");
  }</style>`;
  return html.replace('</head>', styles + '</head>').replace('<!-- portfolio-opening -->', opening);
}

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
    transformIndexHtml: portfolioOpening,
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
