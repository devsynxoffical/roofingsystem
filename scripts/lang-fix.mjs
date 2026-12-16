// German pages share the root layout, which renders <html lang="en">. Static export only:
// set lang="de" on the html tag of every page under /de so the document language matches the text.
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const out = "out";
const files = [join(out, "de.html")];
const dir = join(out, "de");
if (existsSync(dir)) for (const f of readdirSync(dir)) if (f.endsWith(".html")) files.push(join(dir, f));
let n = 0;
for (const f of files) {
  if (!existsSync(f)) continue;
  const html = readFileSync(f, "utf8");
  const fixed = html.replace(/<html lang="en"/, '<html lang="de"');
  if (fixed !== html) { writeFileSync(f, fixed); n++; }
}
console.log(`lang-fix: lang="de" set on ${n} German pages`);
