import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import { build, defineConfig, type Plugin } from 'vite';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectRouteHead(
  html: string,
  meta: {
    title: string;
    description: string;
    canonical: string;
    jsonLd: string;
    appHtml?: string;
  }
): string {
  const safeTitle = escapeHtmlText(meta.title);
  const safeDesc = escapeHtmlAttr(meta.description);
  const safeCanonical = escapeHtmlAttr(meta.canonical);
  const safeJsonLd = meta.jsonLd.replace(/<\/script>/gi, '<\\/script>');

  let out = html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${safeCanonical}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${safeCanonical}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`
    )
    .replace(
      /<script\s+id="nowtech-jsonld"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
      `<script id="nowtech-jsonld" type="application/ld+json">${safeJsonLd}</script>`
    );

  if (typeof meta.appHtml === 'string') {
    out = out.replace(
      /<div\s+id="root"><\/div>/i,
      `<div id="root">${meta.appHtml}</div>`
    );
  }

  return out;
}

function seoPrerenderPlugin(): Plugin {
  let isSsrBuild = false;
  let isBuildCommand = false;

  return {
    name: 'nowtech-seo-prerender',
    configResolved(config) {
      isSsrBuild = Boolean(config.build.ssr);
      isBuildCommand = config.command === 'build';
    },
    configureServer(server) {
      return () => {
        server.middlewares.use(async (req, _res, next) => {
          if (req.url && !req.url.includes('.') && !req.url.startsWith('/@')) {
            // Let Vite SPA fallback handle known routes in dev
          }
          next();
        });
      };
    },
    async transformIndexHtml(html, ctx) {
      if (isBuildCommand || !ctx.server || !ctx.originalUrl) {
        return html;
      }
      try {
        const mod = await ctx.server.ssrLoadModule('/src/entry-server.tsx');
        const pathname = ctx.originalUrl.split('?')[0];
        const route = mod.resolveRouteFromPath(pathname);
        const jsonLd = JSON.stringify(mod.buildStructuredDataGraph(route));
        return injectRouteHead(html, {
          title: route.title,
          description: route.description,
          canonical: route.canonical,
          jsonLd,
        });
      } catch {
        return html;
      }
    },
    async closeBundle() {
      if (!isBuildCommand || isSsrBuild) return;

      const rootDir = __dirname;
      const distDir = path.resolve(rootDir, 'dist');
      const ssrOutDir = path.resolve(rootDir, '.vite-ssr');
      const templatePath = path.resolve(distDir, 'index.html');

      if (!fs.existsSync(templatePath)) return;
      const templateHtml = fs.readFileSync(templatePath, 'utf8');

      try {
        await build({
          configFile: false,
          plugins: [react(), tailwindcss()],
          resolve: {
            alias: {
              '@': rootDir,
            },
          },
          build: {
            ssr: path.resolve(rootDir, 'src/entry-server.tsx'),
            outDir: ssrOutDir,
            emptyOutDir: true,
            write: true,
          },
          logLevel: 'silent',
        });

        const ssrFiles = fs.readdirSync(ssrOutDir);
        const entryFile = ssrFiles.find((f) => f.startsWith('entry-server'));
        if (!entryFile) {
          throw new Error('SSR entry bundle not found after build');
        }

        const ssrModule = await import(
          pathToFileURL(path.resolve(ssrOutDir, entryFile)).href
        );

        const routes = ssrModule.ALL_SEO_ROUTES as Array<{
          id: string;
          path: string;
          title: string;
          description: string;
          canonical: string;
        }>;

        for (const route of routes) {
          const appHtml = ssrModule.renderRoute(route.path);
          const jsonLd = JSON.stringify(ssrModule.buildStructuredDataGraph(route));
          const renderedHtml = injectRouteHead(templateHtml, {
            title: route.title,
            description: route.description,
            canonical: route.canonical,
            jsonLd,
            appHtml,
          });

          const outFile =
            route.path === '/'
              ? path.resolve(distDir, 'index.html')
              : path.resolve(distDir, `${route.path.replace(/^\//, '')}.html`);

          fs.mkdirSync(path.dirname(outFile), { recursive: true });
          fs.writeFileSync(outFile, renderedHtml, 'utf8');
        }

        // Generate static 404.html with noindex so unknown paths do not become soft-404s
        const notFoundHtml = templateHtml
          .replace(/<title>[\s\S]*?<\/title>/i, '<title>Página não encontrada | NowTech Solar</title>')
          .replace(
            /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
            '<meta name="robots" content="noindex, nofollow" />'
          )
          .replace(
            /<div\s+id="root"><\/div>/i,
            `<div id="root"><main style="min-height:70vh;display:flex;align-items:center;justify-content:center;padding:2rem;text-align:center;font-family:sans-serif"><div><h1 style="font-size:2rem;font-weight:800;color:#0f172a;margin-bottom:0.75rem">Página não encontrada</h1><p style="color:#475569;margin-bottom:1.5rem">O endereço acessado não está disponível. Volte para a página inicial da NowTech Solar.</p><a href="/" style="display:inline-block;padding:0.75rem 1.5rem;background:#f97316;color:#fff;font-weight:700;border-radius:0.75rem;text-decoration:none">Voltar ao início</a></div></main></div>`
          );
        fs.writeFileSync(path.resolve(distDir, '404.html'), notFoundHtml, 'utf8');
      } finally {
        fs.rmSync(ssrOutDir, { recursive: true, force: true });
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), seoPrerenderPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
