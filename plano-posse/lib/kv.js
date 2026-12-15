// Utilidades das funções do Cloudflare Pages. Banco D1 (binding "DB"); tabelas criadas sozinhas.
let pronto = false;
export async function db(env) {
  if (!pronto) {
    await env.DB.batch([
      env.DB.prepare('CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT)'),
      env.DB.prepare('CREATE TABLE IF NOT EXISTS ev (dia TEXT, k TEXT, n INTEGER, PRIMARY KEY (dia, k))'),
    ]);
    pronto = true;
  }
  return env.DB;
}
export const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json' } });
export const clean = (v, n) => String(v || '').replace(/[<>]/g, '').trim().slice(0, n);
export const getJ = async (env, k) => { const r = await (await db(env)).prepare('SELECT v FROM kv WHERE k = ?').bind(k).first(); return r ? JSON.parse(r.v) : null; };
export const setJ = async (env, k, o) => (await db(env)).prepare('INSERT INTO kv (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v').bind(k, JSON.stringify(o)).run();
export const listJ = async (env, prefix) => {
  const { results } = await (await db(env)).prepare('SELECT k, v FROM kv WHERE k >= ? AND k < ? ORDER BY k').bind(prefix, prefix + '\uffff').all();
  return results.map(r => ({ key: r.k, val: JSON.parse(r.v) }));
};
export const isAdmin = (env, url) => !!env.KIWIFY_KEY && url.searchParams.get('key') === env.KIWIFY_KEY;
export const rid = () => Date.now() + '-' + Math.random().toString(36).slice(2, 7);
// segredo para assinar o login: criado sozinho na primeira vez e guardado no KV
export async function secret(env) {
  if (env.SIGN_SECRET) return env.SIGN_SECRET;
  let s = await getJ(env, 'cfg:sign');
  if (!s) { const a = new Uint8Array(24); crypto.getRandomValues(a); s = [...a].map(b => b.toString(16).padStart(2, '0')).join(''); await (await db(env)).prepare('INSERT OR IGNORE INTO kv (k, v) VALUES (?, ?)').bind('cfg:sign', JSON.stringify(s)).run(); s = await getJ(env, 'cfg:sign'); }
  return s;
}
export async function sign(env, email) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(await secret(env)), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(email));
  return [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
}
