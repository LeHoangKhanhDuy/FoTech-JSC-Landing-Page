import type { Plugin, PreviewServer, ViteDevServer } from "vite";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { getMetaTags, pageSeo } from "../src/pageSeo";

const paths = Object.keys(pageSeo);
const fileName = (path: string) => path === "/" ? "index.html" : path.slice(1) + ".html";

function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function renderPage(template: string, path: string) {
  const page = pageSeo[path];
  const tags = Object.entries(getMetaTags(page)).flatMap(([attribute, values]) =>
    Object.entries(values).map(([key, value]) => `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`)
  );
  const head = [
    `<title>${escapeHtml(page.title)}</title>`,
    `<link rel="canonical" href="${escapeHtml(page.canonical)}" />`,
    ...tags,
    `<script type="application/ld+json" id="page-seo-schema">${JSON.stringify(page.schema).replaceAll("<", "\\u003c")}</script>`,
  ].join("\n    ");

  // Only show the fallback when scripting is disabled, never during React startup.
  const links = paths.filter((href) => href !== path).map((href) =>
    `<li><a class="underline" href="${href}">${escapeHtml(pageSeo[href].title)}</a></li>`
  );
  const intro = `<main class="mx-auto max-w-3xl px-6 py-16">
    <h1 class="text-3xl font-bold">${escapeHtml(page.title)}</h1>
    <p class="my-5">${escapeHtml(page.description)}</p>
    <nav aria-label="FoTech Solutions"><ul class="space-y-2">${links.join("")}</ul></nav>
  </main>`;

  return template
    .replace("</head>", () => `  ${head}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root"><noscript>${intro}</noscript></div>`);
}

// Match the public Vercel redirects and rewrites in local development and preview.
function serveRoutes(server: ViteDevServer | PreviewServer, preview: boolean) {
  server.middlewares.use((req, res, next) => {
    const url = new URL(req.url ?? "/", "http://localhost");
    const path = url.pathname.replace(/\/$/, "") || "/";
    const canonical = paths.find((p) => path === "/" + fileName(p) || (p !== "/" && p === "/app" + path));
    if (canonical) {
      res.writeHead(308, { Location: canonical + url.search });
      res.end();
      return;
    }
    if (preview && paths.includes(path)) req.url = "/" + fileName(path) + url.search;
    next();
  });
}

export function pageHtml(): Plugin {
  let outDir: string;
  return {
    name: "fotech-page-html",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    configureServer(server) {
      serveRoutes(server, false);
    },
    configurePreviewServer(server) {
      serveRoutes(server, true);
    },
    transformIndexHtml(html, ctx) {
      if (!ctx.server) return html;
      const { pathname } = new URL(ctx.originalUrl ?? ctx.path, "http://localhost");
      const path = pathname.replace(/\/$/, "") || "/";
      return renderPage(html, paths.includes(path) ? path : "/");
    },
    async writeBundle() {
      const template = await readFile(resolve(outDir, "index.html"), "utf8");
      await Promise.all(paths.map(async (path) => {
        const file = resolve(outDir, fileName(path));
        await mkdir(dirname(file), { recursive: true });
        await writeFile(file, renderPage(template, path), "utf8");
      }));
    },
  };
}
