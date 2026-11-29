"""Audit the static export in out/ after `npm run build`.

Checks every indexable page: one H1, title under 60 characters, description under 155,
unique titles and descriptions, valid JSON-LD, FAQ schema text present in the visible text,
no duplicate FAQ questions, no em dashes, and no broken internal links.
Run from the repository root: python3 seo/tools/audit_built.py
"""
import collections, glob, html, json, os, re, sys

txt = lambda x: re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", x))).strip()
bad, faqbad = [], []
titles, descs = collections.Counter(), collections.Counter()
links, pages, answers = set(), set(), 0
for f in glob.glob("out/**/*.html", recursive=True):
    h = open(f).read()
    p = "/" + os.path.relpath(f, "out").replace("index.html", "").replace(".html", "")
    pages.add(p.rstrip("/") or "/")
    if 'content="noindex' in h:
        continue
    t = html.unescape(re.search(r"<title>(.*?)</title>", h).group(1))
    d = html.unescape(re.search(r'name="description" content="([^"]*)"', h).group(1))
    titles[t] += 1
    descs[d] += 1
    h1 = len(re.findall(r"<h1[\s>]", h))
    if len(t) > 60 or len(d) > 155 or h1 != 1 or "—" in h:
        bad.append((p, f"title {len(t)}", f"description {len(d)}", f"h1 {h1}", "em dash" if "—" in h else ""))
    vis = txt(h)
    for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>', h, re.S):
        try:
            j = json.loads(b)
        except Exception as e:
            bad.append((p, "invalid JSON-LD", str(e)[:60]))
            continue
        if j.get("@type") == "FAQPage":
            names = [q["name"] for q in j["mainEntity"]]
            if len(names) != len(set(names)):
                faqbad.append((p, "duplicate FAQ question"))
            for q in j["mainEntity"]:
                if q["name"] not in vis or q["acceptedAnswer"]["text"] not in vis:
                    faqbad.append((p, q["name"][:60]))
    answers += 'id="quick-answer"' in h
    links |= set(x.split("#")[0].rstrip("/") or "/" for x in re.findall(r'href="(/[^"]*)"', h)
                 if not re.search(r"\.(png|jpg|ico|webp|svg|xml|txt|mp4)$|^/_next", x))
broken = [l for l in links if l not in pages and l.split("?")[0] not in pages]
dup_t = [k for k, v in titles.items() if v > 1]
dup_d = [k for k, v in descs.items() if v > 1]
print(f"pages {len(titles)} | quick answers {answers}")
print("page issues:", bad or "none")
print("duplicate titles:", dup_t or "none", "| duplicate descriptions:", dup_d or "none")
print("FAQ schema mismatches:", faqbad or "none")
print("broken internal links:", broken or "none")
sys.exit(1 if (bad or faqbad or broken or dup_t or dup_d) else 0)
