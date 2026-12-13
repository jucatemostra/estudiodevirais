// Confere se o e-mail comprou (ou está na lista ACESSO_LIVRE) e devolve um token assinado.
import { getStore } from '@netlify/blobs';
import { createHmac } from 'node:crypto';

const sign = email => createHmac('sha256', process.env.SIGN_SECRET || 'troque-isto').update(email).digest('hex').slice(0, 32);
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json' } });

export default async (req) => {
  if (req.method !== 'POST') return json({ ok: false }, 405);
  let b; try { b = await req.json(); } catch { return json({ ok: false }, 400); }
  const email = String(b.email || '').trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ ok: false, erro: 'email' });
  if (b.token && b.token !== sign(email)) return json({ ok: false, erro: 'token' });
  const livre = (process.env.ACESSO_LIVRE || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
  let ativo = livre.includes(email);
  const codigo = String(b.codigo || '').trim().toUpperCase();
  if (!ativo && codigo) {
    const validos = (process.env.CODIGOS_BETA || '').toUpperCase().split(',').map(s => s.trim()).filter(Boolean);
    if (!validos.includes(codigo)) return json({ ok: false, erro: 'codigo' });
    const cs = getStore({ name: 'codigos', consistency: 'strong' });
    const uso = await cs.get(codigo, { type: 'json' });
    if (uso && uso.email !== email) return json({ ok: false, erro: 'codigo_usado' });
    if (!uso) await cs.setJSON(codigo, { email, em: new Date().toISOString() });
    await getStore({ name: 'compradores', consistency: 'strong' }).setJSON(email, { ativo: true, beta: codigo, em: new Date().toISOString() });
    ativo = true;
  }
  if (!ativo) {
    const r = await getStore({ name: 'compradores', consistency: 'strong' }).get(email, { type: 'json' });
    ativo = !!(r && r.ativo);
  }
  return ativo ? json({ ok: true, token: sign(email) }) : json({ ok: false, erro: 'nao_encontrado' });
};

export const config = { path: '/api/acesso' };
