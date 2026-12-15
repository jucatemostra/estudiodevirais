// Contato de quem pediu lembretes (autorização marcada na tela). Leitura: GET ?key=KIWIFY_KEY
import { json, clean, setJ, listJ, isAdmin, rid } from '../../lib/kv.js';
export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  if (request.method === 'GET') { if (!isAdmin(env, url)) return json({ ok: false }, 403); return json((await listJ(env, 'lead:')).map(x => x.val)); }
  if (request.method !== 'POST') return json({ ok: false }, 405);
  let b; try { b = await request.json(); } catch { return json({ ok: false }, 400); }
  const contato = clean(b.contato, 80);
  const mail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(contato); const tel = contato.replace(/\D/g, '');
  if (!mail && (tel.length < 10 || tel.length > 13)) return json({ ok: false }, 400);
  await setJ(env, 'lead:' + rid(), { contato, tipo: mail ? 'email' : 'whatsapp', concurso: clean(b.concurso, 20), prova: clean(b.prova, 10), utm: clean(b.utm, 20), autoriza: true, em: new Date().toISOString() });
  return json({ ok: true });
}
