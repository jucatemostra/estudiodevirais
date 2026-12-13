// Recebe os avisos de venda da Kiwify e libera/bloqueia o e-mail do comprador.
// URL configurada na Kiwify: https://<site>/api/kiwify?key=<KIWIFY_KEY>
import { getStore } from '@netlify/blobs';

const pick = (o, paths) => { for (const p of paths) { const v = p.split('.').reduce((a, k) => (a == null ? a : a[k]), o); if (v) return v; } return null; };

export default async (req) => {
  const url = new URL(req.url);
  if (!process.env.KIWIFY_KEY || url.searchParams.get('key') !== process.env.KIWIFY_KEY) return new Response('forbidden', { status: 403 });
  if (req.method !== 'POST') return new Response('ok');
  let body; try { body = await req.json(); } catch { return new Response('bad json', { status: 400 }); }
  const email = String(pick(body, ['Customer.email', 'customer.email', 'Customer.Email', 'buyer.email', 'email']) || '').trim().toLowerCase();
  const status = String(pick(body, ['order_status', 'webhook_event_type', 'status', 'event']) || '').toLowerCase();
  const order = pick(body, ['order_id', 'order_ref', 'id']) || '';
  const store = getStore({ name: 'compradores', consistency: 'strong' });
  const log = getStore('kiwify-eventos');
  await log.setJSON(`${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, { status, email, order, recebido: new Date().toISOString() });
  if (!email) return new Response('sem email', { status: 200 });
  const liberar = ['paid', 'approved', 'order_approved', 'compra_aprovada'].includes(status);
  const bloquear = ['refunded', 'chargedback', 'chargeback', 'order_refunded', 'compra_reembolsada'].includes(status);
  if (liberar) await store.setJSON(email, { ativo: true, desde: new Date().toISOString(), order });
  else if (bloquear) await store.setJSON(email, { ativo: false, ate: new Date().toISOString(), order, motivo: status });
  return new Response('ok');
};

export const config = { path: '/api/kiwify' };
