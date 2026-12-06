export function normalizeHost(value) {
  const host = String(value ?? '').trim().toLowerCase().replace(/\.$/, '');
  return /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(host) && host.length <= 253 ? host : null;
}
export function allowLegacy(hostname, {dev=false, previewHost=''} = {}) {
  const host = String(hostname ?? '').toLowerCase();
  if (host === 'dominionblack.com' || host === 'www.dominionblack.com') return true;
  if (dev && ['localhost','127.0.0.1','[::1]'].includes(host)) return true;
  const configured = normalizeHost(previewHost);
  return Boolean(configured && configured === host && configured.endsWith('.pages.dev'));
}
export function safeDraft(data, hostname) {
  const host = normalizeHost(hostname);
  if (!host || !data || data.domain !== host || data.mode !== 'draft' || data.trading_enabled !== false) return null;
  const color = v => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? v : '#dc2626';
  const name = typeof data.display_name === 'string' ? data.display_name.trim().slice(0,150) : '';
  if (!name) return null;
  return {name, support:typeof data.support_email==='string'&&/^[a-z0-9._+\-]+@[a-z0-9.\-]+$/i.test(data.support_email)&&data.support_email.split('@')[1].toLowerCase()===host?data.support_email:null, supportReady:data.support_ready===true, primary:color(data.primary_color), secondary:color(data.secondary_color)};
}
export async function resolveDraft(hostname, {url, key, fetcher=fetch} = {}) {
  const host = normalizeHost(hostname);
  if (!host || url !== 'https://bncqfvifoctxourqimul.supabase.co' || typeof key !== 'string' || !key) return null;
  const response = await fetcher(`${url}/rest/v1/rpc/db_wl_public_domain_v67`, {
    method:'POST', headers:{apikey:key, ...(key.startsWith('eyJ') ? {Authorization:`Bearer ${key}`} : {}), 'Content-Type':'application/json'}, body:JSON.stringify({p_domain:host}),
    cache:'no-store', credentials:'omit', signal:AbortSignal.timeout(7000),
  });
  if (!response.ok) return null;
  return safeDraft(await response.json(), host);
}
