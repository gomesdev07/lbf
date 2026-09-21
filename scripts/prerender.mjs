// Renders the site's routes to static HTML so the result can be published on
// GitHub Pages. Run after `vite build` (see .github/workflows/deploy.yml).
// The static site is written into the build's public directory (.output/public).
import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const base = "/LBF-ADVOCACIA-CONSULTORIA-JURIDICA";
const outDir = join(root, ".output");
const publicDir = join(outDir, "public");
const serverEntry = join(outDir, "server", "index.mjs");
const port = 4173;
const routes = ["/"];

if (!existsSync(serverEntry)) {
  throw new Error(`Server bundle not found at ${serverEntry}. Run \`vite build\` first.`);
}

const child = spawn(process.execPath, [serverEntry], {
  env: { ...process.env, PORT: String(port), HOST: "127.0.0.1", NODE_ENV: "production" },
  stdio: "inherit",
});

const shutdown = () => {
  if (!child.killed) child.kill("SIGTERM");
};
process.on("exit", shutdown);

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}${base}/`);
      if (res.status < 500) return;
    } catch {
      // not up yet
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("Server did not start in time");
}

try {
  await waitForServer();

  let indexHtml = "";
  for (const route of routes) {
    const res = await fetch(`http://127.0.0.1:${port}${base}${route}`);
    if (!res.ok) throw new Error(`Failed to prerender ${route}: ${res.status} ${res.statusText}`);
    const html = await res.text();
    if (route === "/") indexHtml = html;
    const outFile = join(
      publicDir,
      route === "/" ? "index.html" : `${route.replace(/^\//, "")}/index.html`,
    );
    await mkdir(dirname(outFile), { recursive: true });
    await writeFile(outFile, html, "utf8");
    console.log(`prerendered ${route} -> ${outFile.replace(root + "/", "")}`);
  }

  // GitHub Pages: SPA fallback for unknown paths, and skip Jekyll processing.
  await writeFile(join(publicDir, "404.html"), indexHtml, "utf8");
  await writeFile(join(publicDir, ".nojekyll"), "", "utf8");
  console.log("wrote 404.html and .nojekyll");
} finally {
  shutdown();
}
