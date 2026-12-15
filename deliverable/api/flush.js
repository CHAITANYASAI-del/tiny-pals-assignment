import { get, list, del } from '@vercel/blob';
import { isAuthed } from './_lib.js';

// Owner-only reset for /track. Deletes every stored visit except those that came in through a tagged link
// listed in `keep` (default: cherish), so a reviewer's real visit is never lost while test opens are cleared.
async function listAll(prefix) {
  const out = []; let cursor;
  do { const r = await list({ prefix, cursor, limit: 1000 }); out.push(...r.blobs); cursor = r.hasMore ? r.cursor : undefined; } while (cursor);
  return out;
}
async function tagOf(pathname) {
  try {
    const r = await get(pathname, { access: 'private', useCache: false });
    if (!r?.stream) return '';
    const rec = JSON.parse(await new Response(r.stream).text());
    return `${rec?.src?.tag || ''}|${rec?.ft?.tag || ''}`.toLowerCase();
  } catch { return ''; }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  if (!isAuthed(req)) return res.status(401).json({ error: 'locked' });
  if (!process.env.BLOB_READ_WRITE_TOKEN) return res.status(200).json({ deleted: 0, kept: 0 });
  const keep = String(req.body?.keep ?? 'cherish').toLowerCase().split(',').map((s) => s.trim()).filter(Boolean);
  const blobs = await listAll('s/');
  const drop = [], kept = [];
  for (const b of blobs) {
    const tags = await tagOf(b.pathname);
    (keep.some((k) => tags.split('|').includes(k)) ? kept : drop).push(b.url);
  }
  for (let i = 0; i < drop.length; i += 100) await del(drop.slice(i, i + 100));
  res.status(200).json({ deleted: drop.length, kept: kept.length });
}
