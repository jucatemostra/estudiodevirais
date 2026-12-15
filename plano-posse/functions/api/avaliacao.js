// Avaliações reais (com autorização). Só aparecem na página depois de aprovadas.
import { json, clean, getJ, setJ, listJ, isAdmin, rid } from '../../lib/kv.js';
export async function onRequest({ request, env }) {
  const url = new URL(request.url); const admin = isAdmin(env, url);
  if (request.method === 'POST' && admin && url.searchParams.get('id')) {
    const id = url.searchParams.get('id'); const r = await getJ(env, 'aval:' + id);
    if (!r) return json({ ok: false }, 404);
    r.aprovado = url.searchParams.get('aprovar') === '1'; await setJ(env, 'aval:' + id, r); return json({ ok: true });
  }
  if (request.method === 'POST') {
    let b; try { b = await request.json(); } catch { return json({ ok: false }, 400); }
    const r = { nome: clean(b.nome, 40), concurso: clean(b.concurso, 40), estrelas: Math.max(1, Math.min(5, +b.estrelas || 0)), texto: clean(b.texto, 500), autoriza: !!b.autoriza, email: clean(b.email, 80), em: new Date().toISOString(), aprovado: false };
    if (!r.texto && !r.estrelas) return json({ ok: false }, 400);
    await setJ(env, 'aval:' + rid(), r); return json({ ok: true });
  }
  const out = [];
  for (const { key, val: r } of await listJ(env, 'aval:')) { if (!r) continue; if (admin) out.push({ id: key.slice(5), ...r }); else if (r.aprovado && r.autoriza) out.push({ nome: r.nome, concurso: r.concurso, estrelas: r.estrelas, texto: r.texto }); }
  return json(out);
}
