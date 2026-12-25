// Sends blog/article URLs that are new since the last run to IndexNow.
// Key file: public/<KEY>.txt on both repos (anytime-soccer-training, soccer-directory).
// First run (no saved list) only saves the list: everything was submitted by hand 2026-12-20.
import fs from "node:fs";

const KEY = "dac01f3692cc35f6cdef0acb46ec8c41";
// soccer-near-me.com now 301s to myguestplayers.com (site move), so it is no longer submitted on its own.
const SITES = [
  { host: "www.anytime-soccer.com", match: /\/blog\// },
  { host: "myguestplayers.com", match: /\/(articles|blog)\// },
];
const DIR = ".indexnow-state";
fs.mkdirSync(DIR, { recursive: true });

let failed = false;
for (const { host, match } of SITES) {
  const file = `${DIR}/${host}.json`;
  let xml;
  try {
    const res = await fetch(`https://${host}/sitemap.xml`);
    if (!res.ok) throw new Error(`sitemap ${res.status}`);
    xml = await res.text();
  } catch (e) {
    console.log(`${host}: ${e.message}, skipped`);
    failed = true;
    continue;
  }
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()).filter((u) => match.test(u));
  if (urls.length === 0) { console.log(`${host}: no URLs found, skipped`); failed = true; continue; }
  const seen = fs.existsSync(file) ? new Set(JSON.parse(fs.readFileSync(file, "utf8"))) : null;
  if (!seen) {
    fs.writeFileSync(file, JSON.stringify(urls));
    console.log(`${host}: first run, saved ${urls.length} URLs`);
    continue;
  }
  const fresh = urls.filter((u) => !seen.has(u));
  if (fresh.length) {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host, key: KEY, keyLocation: `https://${host}/${KEY}.txt`, urlList: fresh }),
    });
    console.log(`${host}: sent ${fresh.length} new -> ${res.status}`, fresh.join(" "));
    if (res.status >= 300) { failed = true; continue; } // keep old list so they retry tomorrow
  } else {
    console.log(`${host}: nothing new`);
  }
  fs.writeFileSync(file, JSON.stringify([...new Set([...seen, ...urls])]));
}
if (failed) process.exitCode = 1;
