// Contador do funil (sem dados pessoais), por dia e por criativo. Leitura: GET ?key=KIWIFY_KEY
import { json, isAdmin, db } from '../../lib/kv.js';
const OK = new Set(['lp_view', 'trial_start', 'plan_ready', 'lead', 'paywall_view', 'buy_click', 'popup']);
const c = v => String(v || '').replace(/[^\w-]/g, '').slice(0, 20);
export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  if (request.method === 'GET') {
    if (!isAdmin(env, url)) return json({ ok: false }, 403);
    const { results } = await (await db(env)).prepare('SELECT dia, k, n FROM ev ORDER BY dia, k').all();
    const out = {}; for (const r of results) (out[r.dia] ||= {})[r.k] = r.n; return json(out);
  }
  let b; try { b = JSON.parse(await request.text()); } catch { return json({ ok: false }, 400); }
  if (!OK.has(b.ev)) return json({ ok: false }, 400);
  const day = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10);
  const k = `${b.ev}|${c(b.utm) || '-'}${b.x ? '|' + c(b.x) : ''}`;
  await (await db(env)).prepare('INSERT INTO ev (dia, k, n) VALUES (?, ?, 1) ON CONFLICT(dia, k) DO UPDATE SET n = n + 1').bind(day, k).run();
  return json({ ok: true });
}
