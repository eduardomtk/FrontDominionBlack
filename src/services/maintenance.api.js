import { allowLegacy, normalizeHost } from '../domainGateV67.mjs';
const ENV=import.meta.env;
export function maintenanceDomain(host,env=ENV){
 return allowLegacy(host,{dev:env.DEV,previewHost:env.VITE_LEGACY_PREVIEW_HOST})?'dominionblack.com':normalizeHost(host);
}
export async function fetchPublicMaintenanceSettings(domain=maintenanceDomain(window.location.hostname)){
 const url=String(ENV.VITE_SUPABASE_URL||'').replace(/\/$/,''),key=String(ENV.VITE_SUPABASE_ANON_KEY||'');
 if(url!=='https://bncqfvifoctxourqimul.supabase.co'||!key||!domain)throw Error('Configuração de manutenção indisponível.');
 const r=await fetch(`${url}/rest/v1/rpc/db_wl_maintenance_public_v104`,{method:'POST',headers:{apikey:key,...(key.startsWith('eyJ')?{Authorization:`Bearer ${key}`}:{}) ,'Content-Type':'application/json'},body:JSON.stringify({p_domain:domain}),cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(7000)});
 if(!r.ok)throw Error('Não foi possível conferir a manutenção.');
 const v=await r.json();if(!v||v.domain!==domain||['enabled','view_only','block_trading','global_enabled','local_enabled'].some(k=>typeof v[k]!=='boolean')||typeof v.message!=='string'||(v.global_enabled&&(!v.enabled||!v.block_trading)))throw Error('Resposta de manutenção inválida.');
 return {ok:true,key:'maintenance',value:v};
}
