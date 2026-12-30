#!/usr/bin/env bash
# Credential-free check: run the tests, build the site, serve the build on localhost and
# request every local file it references. Submits no forms and contacts no deployed service.
# Set AGENT_CHECK_PORT to change the port.
set -euo pipefail
cd "$(dirname "$0")/.."

if [ ! -d node_modules ]; then
  echo "Dependencies are missing. Run: bash scripts/agent-setup.sh" >&2
  exit 1
fi

npm test
npm run build

node --input-type=module <<'JS'
import { readdirSync, readFileSync } from "node:fs";
import { preview } from "vite";

const output = "dist/client";
const urls = new Set();
for (const file of readdirSync(output, { recursive: true })) {
  if (!/\.(html|css|js)$/.test(file)) continue;
  const text = readFileSync(`${output}/${file}`, "utf8");
  for (const [, url] of text.matchAll(/["'`(](\/(?:assets|fonts|lanterns)\/[\w./-]+\.\w+)(?=["'`)?#])/g)) urls.add(url);
}

const server = await preview({
  logLevel: "error",
  preview: { host: "127.0.0.1", port: Number(process.env.AGENT_CHECK_PORT || 4339), strictPort: true },
});
const base = `http://127.0.0.1:${server.httpServer.address().port}`;
const failures = [];

try {
  const home = await fetch(base);
  const html = await home.text();
  if (home.status !== 200 || !/<title>[^<]+<\/title>/.test(html) || !html.includes('id="root"')) {
    failures.push(`/ returned ${home.status} or is not the portfolio page`);
  }
  if (html.includes("<!-- portfolio-opening -->")) failures.push("/ is missing the prerendered opening");
  for (const url of [...urls, "/favicon.svg", "/Kelly-Chen-Resume.pdf"]) {
    const res = await fetch(base + url);
    const type = res.headers.get("content-type") || "";
    await res.arrayBuffer();
    // Vite answers a missing file with the home page and status 200, so check the type too.
    if (res.status !== 200 || (type.includes("text/html") && !url.endsWith(".html"))) {
      failures.push(`${url} is referenced but missing from the build`);
    }
  }
} finally {
  await server.close();
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log(`Served the home page and ${urls.size + 2} local files successfully.`);
process.exit(0);
JS
