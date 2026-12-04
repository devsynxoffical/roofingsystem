/*
  Runs after `next build` (npm "postbuild"). Makes the static site cheap for AI agents to read:
  1. A Markdown copy of every page next to its HTML: out/index.md for /, out/blog.md for /blog,
     out/blog/x.md for /blog/x. The server returns it when a request sends Accept: text/markdown
     (see public/.htaccess), and it is also linked from each page's <head>.
  2. out/api/mcp-pages.json: title, description and Markdown file for every page, read by the
     read-only MCP server in public/api/mcp.php.
  Only the page's <main> content is converted. Decorative duplicates (aria-hidden), scripts,
  icons, images, forms and videos are left out.
*/
import { readFileSync, writeFileSync, readdirSync, statSync, mkdirSync } from "node:fs";
import { join, relative } from "node:path";
import TurndownService from "turndown";
import { gfm } from "turndown-plugin-gfm";

const OUT = "out";
const SITE = "https://www.roofingsystems.co";
const SKIP = new Set(["404.html", "_not-found.html"]);

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return name === "_next" ? [] : walk(p);
    return p.endsWith(".html") ? [p] : [];
  });
}

const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'");

const td = new TurndownService({ headingStyle: "atx", bulletListMarker: "-", codeBlockStyle: "fenced", emDelimiter: "*" });
td.use(gfm);
td.remove(["script", "style", "noscript", "svg", "img", "picture", "video", "iframe", "form", "button", "input", "select", "textarea", "canvas"]);
// Added rules win over Turndown's built-in ones, so decorative copies and images are dropped here.
td.addRule("dropDecorative", {
  filter: (node) => node.nodeName === "IMG" || node.nodeName === "PICTURE" || (node.getAttribute && node.getAttribute("aria-hidden") === "true"),
  replacement: () => "",
});
// Tables in this site use links and line breaks inside cells; keep cells on one line.
td.addRule("br", { filter: "br", replacement: () => " " });

const pages = [];
for (const file of walk(OUT)) {
  const rel = relative(OUT, file);
  if (SKIP.has(rel)) continue;
  const html = readFileSync(file, "utf8");
  if (/<meta name="robots" content="[^"]*noindex/i.test(html)) continue;
  const main = html.match(/<main\b[\s\S]*<\/main>/i);
  if (!main) continue;

  const path = rel === "index.html" ? "/" : "/" + rel.replace(/\.html$/, "");
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? SITE + path;
  const updated = html.match(/"dateModified":"([^"]+)"/)?.[1];

  const body = td
    .turndown(main[0].replace(/href="\//g, `href="${SITE}/`).replace(/<\/span><span/g, "</span> <span"))
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/^([ \t]*)-[ \t]{2,}/gm, "$1- ")
    .replace(/^[ \t]*-[ \t]*$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  const header = [
    `# ${title}`,
    "",
    `> ${description}`,
    "",
    `URL: ${canonical}`,
    ...(updated ? [`Last updated: ${updated.slice(0, 10)}`] : []),
    "Site guide for AI tools: " + SITE + "/llms.txt",
    "",
    "---",
    "",
  ].join("\n");

  const md = rel === "index.html" ? "index.md" : rel.replace(/\.html$/, ".md");
  writeFileSync(join(OUT, md), header + body + "\n");
  pages.push({ path, url: canonical, title, description, markdown: "/" + md });
}

pages.sort((a, b) => (a.path === "/" ? -1 : b.path === "/" ? 1 : a.path.localeCompare(b.path)));
mkdirSync(join(OUT, "api"), { recursive: true });
writeFileSync(join(OUT, "api", "mcp-pages.json"), JSON.stringify({ site: SITE, generated: new Date().toISOString(), pages }));
console.log(`agent-files: ${pages.length} Markdown pages and api/mcp-pages.json written`);
