#!/usr/bin/env node
/**
 * IndexNow ping: submit all sitemap URLs to api.indexnow.org so Bing,
 * Yandex, and other IndexNow participants pick up new/changed pages fast.
 * Run after a production deploy:  node scripts/indexnow-ping.mjs
 */
const HOST = 'talentaneonboxserang.vercel.app';
const KEY = '1bac790476354314bacf79889d3cdf23';
const BASE = `https://${HOST}`;

async function fetchSitemapUrls() {
  const res = await fetch(`${BASE}/sitemap-index.xml`);
  if (!res.ok) throw new Error(`sitemap-index HTTP ${res.status}`);
  const indexXml = await res.text();
  const sitemaps = [...indexXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const urls = new Set();
  for (const sm of sitemaps) {
    const r = await fetch(sm);
    if (!r.ok) throw new Error(`${sm} HTTP ${r.status}`);
    const xml = await r.text();
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) urls.add(m[1]);
  }
  return [...urls];
}

const urlList = await fetchSitemapUrls();
console.log(`Submitting ${urlList.length} URLs for ${HOST} via IndexNow...`);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `${BASE}/${KEY}.txt`,
    urlList,
  }),
});
const body = await res.text();
console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
if (body) console.log(body);
if (res.status !== 200 && res.status !== 202) process.exit(1);
console.log('IndexNow submission accepted.');
