import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { faqCategories, faqDescription, faqMarkdown, faqSchema, faqTitle } from "../src/content/faq";
import { FAQ_URL, insuranceDisclaimer, KNOWLEDGE_BASE_PATH, MEMBERSHIP_URL } from "../src/content/membership";
import { faqTextParts } from "../src/content/faqLinks";

export const escapeHtml = (text: string) => text.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character] ?? character);
const linkedText = (text: string) => faqTextParts(text).map((part) => part.href ? `<a class="text-primary underline break-words" href="${escapeHtml(part.href)}">${escapeHtml(part.text)}</a>` : escapeHtml(part.text)).join("");

export function faqStaticContent(logoUrl: string) {
  const navigation = [["/", "Home"], ["/team-usa", "Team USA"], ["/events", "Events"], ["/collegiate", "Collegiate Programs"], ["/coaches-officials", "Coaches/Officials"], ["/faq", "FAQ"], ["/contact", "Contact"]];
  return `<header class="bg-background border-b border-border"><nav class="container mx-auto px-4 py-4 flex flex-wrap items-center gap-5" aria-label="Main navigation"><a href="/"><img src="${escapeHtml(logoUrl)}" alt="USA Grappling" class="h-14 w-auto" /></a>${navigation.map(([href, label]) => `<a href="${href}" class="text-sm text-primary">${label}</a>`).join("")}<a href="${MEMBERSHIP_URL}" class="bg-accent text-accent-foreground px-5 py-3 rounded-md">Join Now</a></nav></header>
  <main><section class="py-20 bg-primary text-primary-foreground"><div class="container mx-auto px-4 max-w-3xl text-center"><h1 class="font-display text-4xl md:text-5xl font-bold mb-6">Frequently Asked Questions</h1><p class="text-lg">${escapeHtml(faqDescription)}</p></div></section>
  <section class="py-12 bg-background"><div class="container mx-auto px-4 max-w-4xl"><nav aria-label="FAQ categories" class="flex flex-wrap gap-4 mb-10">${faqCategories.map((category) => `<a class="text-primary underline" href="#${category.id}">${escapeHtml(category.title)}</a>`).join("")}</nav>
  <aside class="border-l-4 border-accent bg-secondary p-5 mb-10"><h2 class="font-display text-xl mb-3">Insurance information: 2025–26</h2><p>${escapeHtml(insuranceDisclaimer)}</p></aside>
  ${faqCategories.map((category) => `<section id="${category.id}" class="mb-12 scroll-mt-24"><h2 class="font-display text-2xl mb-5">${escapeHtml(category.title)}</h2>${category.faqs.map((entry) => `<details class="border border-border rounded-lg px-5 py-4 mb-3 bg-card"><summary class="font-semibold cursor-pointer">${escapeHtml(entry.question)}</summary><div class="pt-4 space-y-3 text-muted-foreground leading-relaxed">${entry.paragraphs.map((paragraph) => `<p>${linkedText(paragraph)}</p>`).join("")}${entry.bullets ? `<ul class="list-disc pl-5 space-y-2">${entry.bullets.map((bullet) => `<li>${linkedText(bullet)}</li>`).join("")}</ul>` : ""}</div></details>`).join("")}${category.cta ? `<a href="${escapeHtml(category.cta.href)}" class="inline-flex mt-4 bg-primary text-primary-foreground rounded-md px-5 py-3">${escapeHtml(category.cta.label)}</a>` : ""}</section>`).join("")}
  </div></section></main>`;
}

export function faqDocument(template: string, logoUrl: string): string {
  const description = escapeHtml(faqDescription);
  const title = `${faqTitle} | USA Grappling`;
  return template.replace(/<title>[^<]*<\/title>/, `<title data-rh="true">${title}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta data-rh="true" name="description" content="${description}" />`)
    .replace(/<meta property="og:title"[^>]*>/, `<meta data-rh="true" property="og:title" content="${title}" />`)
    .replace(/<meta property="og:description"[^>]*>/, `<meta data-rh="true" property="og:description" content="${description}" />`)
    .replace(/<meta name="twitter:title"[^>]*>/, `<meta data-rh="true" name="twitter:title" content="${title}" />`)
    .replace(/<meta name="twitter:description"[^>]*>/, `<meta data-rh="true" name="twitter:description" content="${description}" />`)
    .replace("</head>", `<link data-rh="true" rel="canonical" href="${FAQ_URL}" /><meta data-rh="true" property="og:url" content="${FAQ_URL}" /><script data-rh="true" type="application/ld+json">${JSON.stringify(faqSchema()).replace(/</g, "\\u003c")}</script></head>`)
    .replace('<div id="root"></div>', `<div id="root">${faqStaticContent(logoUrl)}</div>`);
}

// Both exports are produced from exactly the same source as the React FAQ.
export function faqExportPlugin(): Plugin {
  let root = process.cwd();
  return {
    name: "usa-grappling-faq-export",
    configResolved(config) {
      root = config.root;
      const destination = path.join(root, "public", KNOWLEDGE_BASE_PATH);
      mkdirSync(path.dirname(destination), { recursive: true });
      writeFileSync(destination, faqMarkdown());
    },
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const requestPath = req.url?.split("?")[0];
        if (requestPath === KNOWLEDGE_BASE_PATH) {
          res.setHeader("Content-Type", "text/markdown; charset=utf-8");
          res.end(faqMarkdown());
          return;
        }
        if (requestPath !== "/faq" && requestPath !== "/faq/" && requestPath !== "/faq/index.html") return next();
        try {
          const html = faqDocument(readFileSync(path.join(root, "index.html"), "utf8"), "/src/assets/usag-logo.png");
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          // Inject after Vite's transform, which otherwise turns CSS links into
          // JavaScript imports and leaves no-JavaScript readers unstyled.
          const transformed = await server.transformIndexHtml("/faq", html);
          res.end(transformed.replace("</head>", '<link rel="stylesheet" href="/src/index.css?direct" /></head>'));
        } catch (error) { next(error); }
      });
    },
    writeBundle: {
      order: "post",
      handler(options, bundle) {
        const output = path.resolve(root, options.dir ?? "dist");
        const logo = Object.keys(bundle).find((name) => /usag-logo.*\.png$/.test(name));
        const template = readFileSync(path.join(output, "index.html"), "utf8");
        mkdirSync(path.join(output, "faq"), { recursive: true });
        writeFileSync(path.join(output, "faq/index.html"), faqDocument(template, logo ? `/${logo}` : "/favicon.png"));
      },
    },
  };
}