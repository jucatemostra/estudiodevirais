// Recebe os avisos de venda da Kiwify e libera/bloqueia o e-mail do comprador.
// URL na Kiwify: https://<site>/api/kiwify?key=<KIWIFY_KEY>
import { getJ, setJ, isAdmin, listJ, json } from '../../lib/kv.js';
const pick = (o, paths) => { for (const p of paths) { const v = p.split('.').reduce((a, k) => (a == null ? a : a[k]), o); if (v) return v; } return null; };
export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  if (!isAdmin(env, url)) return new Response('forbidden', { status: 403 });
  if (request.method !== 'POST') return json({ eventos: await listJ(env, 'kev:'), compradores: await listJ(env, 'comprador:') });
  let body; try { body = await request.json(); } catch { return new Response('bad json', { status: 400 }); }
  const email = String(pick(body, ['Customer.email', 'customer.email', 'Customer.Email', 'buyer.email', 'email']) || '').trim().toLowerCase();
  const status = String(pick(body, ['order_status', 'webhook_event_type', 'status', 'event']) || '').toLowerCase();
  const order = pick(body, ['order_id', 'order_ref', 'id']) || '';
  await setJ(env, `kev:${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, { status, email, order, recebido: new Date().toISOString(), campos: Object.keys(body || {}) });
  if (!email) return new Response('sem email');
  const liberar = ['paid', 'approved', 'order_approved', 'compra_aprovada'].includes(status);
  const bloquear = ['refunded', 'chargedback', 'chargeback', 'order_refunded', 'compra_reembolsada'].includes(status);
  if (liberar) await setJ(env, 'comprador:' + email, { ativo: true, desde: new Date().toISOString(), order });
  else if (bloquear) await setJ(env, 'comprador:' + email, { ativo: false, ate: new Date().toISOString(), order, motivo: status });
  return new Response('ok');
}
