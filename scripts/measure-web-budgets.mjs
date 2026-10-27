import { chromium } from "@playwright/test";
import { gzipSync } from "node:zlib";
import { mkdir, writeFile } from "node:fs/promises";
const origin = "http://localhost:3101";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const work = [],
  files = new Map();
page.on("response", (r) => {
  const url = r.url();
  if (url.startsWith(origin) && /\.(js|woff2)(\?|$)/.test(url)) {
    work.push(
      (async () => {
        if (!r.ok()) throw new Error(`Asset failed: ${r.status()}`);
        const body = await r.body();
        files.set(url, {
          url: url.replace(origin, ""),
          bytes: body.length,
          gzipBytes: gzipSync(body).length,
        });
      })(),
    );
  }
});
await page.goto(origin, { waitUntil: "networkidle" });
await Promise.all(work);
const scripts = [...files.values()].filter((x) => /\.js(\?|$)/.test(x.url)),
  fonts = [...files.values()].filter((x) => /\.woff2(\?|$)/.test(x.url));
const js = scripts.reduce((n, x) => n + x.gzipBytes, 0),
  font = fonts.reduce((n, x) => n + x.bytes, 0);
await mkdir("output/video-redesign", { recursive: true });
await writeFile(
  "output/video-redesign/web-budgets.json",
  JSON.stringify(
    {
      measuredAt: new Date().toISOString(),
      origin,
      route: "/",
      jsGzipBytes: js,
      fontBytes: font,
      scripts,
      fonts,
    },
    null,
    2,
  ),
);
console.log(
  JSON.stringify({
    homeJsGzipKiB: js / 1024,
    loadedFontKiB: font / 1024,
    scriptCount: scripts.length,
    fontCount: fonts.length,
  }),
);
await browser.close();
if (js > 300 * 1024 || font > 120 * 1024) process.exitCode = 1;
