// Contador do funil (sem dados pessoais): conta eventos por dia e por criativo (utm_content).
// Leitura: GET /api/evento?key=<KIWIFY_KEY>
import { getStore } from '@netlify/blobs';
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json' } });
const OK = new Set(['lp_view', 'trial_start', 'plan_ready', 'lead', 'paywall_view', 'buy_click', 'popup']);
const clean = v => String(v || '').replace(/[^\w-]/g, '').slice(0, 20);

export default async (req) => {
  const store = getStore({ name: 'funil', consistency: 'strong' });
  const url = new URL(req.url);
  if (req.method === 'GET') {
    if (!url.searchParams.get('key') || url.searchParams.get('key') !== process.env.KIWIFY_KEY) return json({ ok: false }, 403);
    const { blobs } = await store.list(); const out = {};
    for (const b of blobs) out[b.key] = await store.get(b.key, { type: 'json' });
    return json(out);
  }
  let b; try { b = JSON.parse(await req.text()); } catch { return json({ ok: false }, 400); }
  if (!OK.has(b.ev)) return json({ ok: false }, 400);
  const day = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10); // horário de Brasília
  const key = `${day}`; const cur = (await store.get(key, { type: 'json' })) || {};
  const k = `${b.ev}|${clean(b.utm) || '-'}${b.x ? '|' + clean(b.x) : ''}`;
  cur[k] = (cur[k] || 0) + 1;
  await store.setJSON(key, cur);
  return json({ ok: true });
};
export const config = { path: '/api/evento' };
