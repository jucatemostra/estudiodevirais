// Confere se o e-mail comprou (ou está em ACESSO_LIVRE / usou código beta) e devolve um token assinado.
import { json, getJ, setJ, sign } from '../../lib/kv.js';
export async function onRequestPost({ request, env }) {
  let b; try { b = await request.json(); } catch { return json({ ok: false }, 400); }
  const email = String(b.email || '').trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ ok: false, erro: 'email' });
  if (b.token && b.token !== await sign(env, email)) return json({ ok: false, erro: 'token' });
  const livre = (env.ACESSO_LIVRE || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
  let ativo = livre.includes(email);
  const codigo = String(b.codigo || '').trim().toUpperCase();
  if (!ativo && codigo) {
    const validos = (env.CODIGOS_BETA || '').toUpperCase().split(',').map(s => s.trim()).filter(Boolean);
    if (!validos.includes(codigo)) return json({ ok: false, erro: 'codigo' });
    const uso = await getJ(env, 'codigo:' + codigo);
    if (uso && uso.email !== email) return json({ ok: false, erro: 'codigo_usado' });
    if (!uso) await setJ(env, 'codigo:' + codigo, { email, em: new Date().toISOString() });
    await setJ(env, 'comprador:' + email, { ativo: true, beta: codigo, em: new Date().toISOString() });
    ativo = true;
  }
  if (!ativo) { const r = await getJ(env, 'comprador:' + email); ativo = !!(r && r.ativo); }
  return ativo ? json({ ok: true, token: await sign(env, email) }) : json({ ok: false, erro: 'nao_encontrado' });
}
