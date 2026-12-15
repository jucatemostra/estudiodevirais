// Guarda o contato de quem pediu lembretes (com autorização marcada na tela).
// Leitura: GET /api/lead?key=<KIWIFY_KEY>
import { getStore } from '@netlify/blobs';
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json' } });
const clean = (v, n) => String(v || '').replace(/[<>]/g, '').trim().slice(0, n);

export default async (req) => {
  const store = getStore({ name: 'leads', consistency: 'strong' });
  const url = new URL(req.url);
  if (req.method === 'GET') {
    if (!url.searchParams.get('key') || url.searchParams.get('key') !== process.env.KIWIFY_KEY) return json({ ok: false }, 403);
    const { blobs } = await store.list(); const out = [];
    for (const b of blobs) out.push(await store.get(b.key, { type: 'json' }));
    return json(out);
  }
  if (req.method !== 'POST') return json({ ok: false }, 405);
  let b; try { b = await req.json(); } catch { return json({ ok: false }, 400); }
  const contato = clean(b.contato, 80);
  const mail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(contato); const tel = contato.replace(/\D/g, '');
  if (!mail && (tel.length < 10 || tel.length > 13)) return json({ ok: false }, 400);
  await store.setJSON(Date.now() + '-' + Math.random().toString(36).slice(2, 7), { contato, tipo: mail ? 'email' : 'whatsapp', concurso: clean(b.concurso, 20), prova: clean(b.prova, 10), utm: clean(b.utm, 20), autoriza: true, em: new Date().toISOString() });
  return json({ ok: true });
};
export const config = { path: '/api/lead' };
