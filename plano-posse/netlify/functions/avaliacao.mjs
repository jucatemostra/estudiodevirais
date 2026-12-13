// Recebe avaliações reais dos usuários (com autorização) e lista as aprovadas para a página de venda.
import { getStore } from '@netlify/blobs';
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json' } });
const clean = (v, n) => String(v || '').replace(/[<>]/g, '').trim().slice(0, n);

export default async (req) => {
  const store = getStore({ name: 'avaliacoes', consistency: 'strong' });
  const url = new URL(req.url);
  const admin = url.searchParams.get('key') && url.searchParams.get('key') === process.env.KIWIFY_KEY;
  if (req.method === 'POST' && admin && url.searchParams.get('id')) { // aprovar / reprovar
    const id = url.searchParams.get('id'); const r = await store.get(id, { type: 'json' });
    if (!r) return json({ ok: false }, 404);
    r.aprovado = url.searchParams.get('aprovar') === '1'; await store.setJSON(id, r); return json({ ok: true });
  }
  if (req.method === 'POST') {
    let b; try { b = await req.json(); } catch { return json({ ok: false }, 400); }
    const r = { nome: clean(b.nome, 40), concurso: clean(b.concurso, 40), estrelas: Math.max(1, Math.min(5, +b.estrelas || 0)), texto: clean(b.texto, 500), autoriza: !!b.autoriza, email: clean(b.email, 80), em: new Date().toISOString(), aprovado: false };
    if (!r.texto && !r.estrelas) return json({ ok: false }, 400);
    await store.setJSON(Date.now() + '-' + Math.random().toString(36).slice(2, 7), r);
    return json({ ok: true });
  }
  const { blobs } = await store.list(); const out = [];
  for (const bl of blobs) { const r = await store.get(bl.key, { type: 'json' }); if (!r) continue; if (admin) out.push({ id: bl.key, ...r }); else if (r.aprovado && r.autoriza) out.push({ nome: r.nome, concurso: r.concurso, estrelas: r.estrelas, texto: r.texto }); }
  return json(out);
};
export const config = { path: '/api/avaliacao' };
