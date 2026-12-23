// Live check for changed pages: node seo/tools/live_check.js /path1 /path2 ...
// Per page, on mobile and desktop: HTTP status, title, canonical, JSON-LD parses,
// console errors, horizontal overflow, and status of every internal link on the page.
const { chromium } = require("playwright");
const BASE = "https://www.roofingsystems.co";
(async () => {
  const paths = process.argv.slice(2);
  const b = await chromium.launch();
  const linkStatus = new Map();
  let fail = 0;
  for (const path of paths) {
    const issues = [];
    let title = "", canonical = "", ld = 0;
    for (const vp of [{ width: 390, height: 844, tag: "mobile" }, { width: 1366, height: 900, tag: "desktop" }]) {
      const ctx = await b.newContext({ viewport: { width: vp.width, height: vp.height } });
      await ctx.route(/googletagmanager|google-analytics|wa\.me/, (r) => r.abort());
      const p = await ctx.newPage();
      const errs = [];
      p.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource|googletagmanager|ERR_FAILED/.test(m.text())) errs.push(m.text().slice(0, 120)); });
      // Errors thrown inside third-party frames (Vimeo, Google) are not ours; count only errors from this site.
      p.on("pageerror", (e) => { const st = e.stack || ""; if (!/https?:\/\/(?!www\.roofingsystems\.co)[^\s)]+/.test(st.split("\n")[1] || "")) errs.push("pageerror: " + e.message.slice(0, 120)); });
      const res = await p.goto(BASE + path, { waitUntil: "load", timeout: 60000 });
      await p.waitForTimeout(1500);
      if (!res || res.status() !== 200) issues.push(`${vp.tag} status ${res && res.status()}`);
      const info = await p.evaluate(() => {
        const lds = [...document.querySelectorAll('script[type="application/ld+json"]')];
        let bad = 0; for (const s of lds) { try { JSON.parse(s.textContent); } catch { bad++; } }
        return {
          title: document.title,
          canonical: document.querySelector('link[rel="canonical"]')?.href || "",
          ld: lds.length, bad,
          overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
          links: [...new Set([...document.querySelectorAll("a[href]")].map((a) => a.href).filter((h) => h.startsWith(location.origin)).map((h) => h.split("#")[0]))],
        };
      });
      title = info.title; canonical = info.canonical; ld = info.ld;
      if (info.bad) issues.push(`${vp.tag} ${info.bad} JSON-LD block(s) do not parse`);
      if (info.overflow) issues.push(`${vp.tag} horizontal overflow`);
      if (errs.length) issues.push(`${vp.tag} console: ${errs.join(" | ")}`);
      if (canonical.replace(/\/$/, "") !== (BASE + path).replace(/\/$/, "")) issues.push(`canonical ${canonical}`);
      if (vp.tag === "desktop") {
        for (const l of info.links) {
          if (!linkStatus.has(l)) {
            // Retry once after 3 s so a brief hosting hiccup is not reported as a broken link.
            let r = await ctx.request.get(l, { maxRedirects: 0 }).catch(() => null);
            if (!r || r.status() !== 200) { await new Promise((ok) => setTimeout(ok, 3000)); r = await ctx.request.get(l, { maxRedirects: 0 }).catch(() => null); }
            linkStatus.set(l, r ? r.status() : 0);
          }
          const s = linkStatus.get(l); if (s !== 200) issues.push(`link ${l} -> ${s}`);
        }
      }
      await ctx.close();
    }
    if (issues.length) fail++;
    console.log(`${issues.length ? "FAIL" : "OK  "} ${path} | ${title} | JSON-LD ${ld}${issues.length ? "\n     " + issues.join("\n     ") : ""}`);
  }
  console.log(`checked ${paths.length} pages, ${linkStatus.size} internal links, ${fail} with issues`);
  await b.close();
  process.exit(fail ? 1 : 0);
})();
