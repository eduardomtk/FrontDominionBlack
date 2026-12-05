// BRL limits are applied to the actual Pix charge, not to foreign account currency.
export const ORIGINAL_DOMAIN = 'dominionblack.com';
export const ORIGINAL_TENANT = '8d7c8ce3-5363-4ea3-8581-834ba143d402';
const UUID=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
export function validMoney(n){return typeof n==='number'&&Number.isFinite(n)&&n>=0.01&&n<=999999999999.99&&Math.abs(n*100-Math.round(n*100))<0.0001;}
export function parseLimits(v,domain,tenantId){
 if(!v||v.domain!==domain||!UUID.test(v.tenant_id||'')||(tenantId&&v.tenant_id!==tenantId)||v.currency!=='BRL'||!validMoney(v.min_pix_brl)||!(v.max_pix_brl===null||(validMoney(v.max_pix_brl)&&v.max_pix_brl>=v.min_pix_brl)))throw Error('Limites da corretora indisponíveis.');
 return {domain:v.domain,tenant_id:v.tenant_id,currency:'BRL',min_pix_brl:v.min_pix_brl,max_pix_brl:v.max_pix_brl};
}
export function withinPixLimits(value,limits){return validMoney(value)&&!!limits&&value>=limits.min_pix_brl&&(limits.max_pix_brl===null||value<=limits.max_pix_brl);}
export async function fetchDepositLimits({domain,tenantId,url,anon,signal},fetcher=fetch){
 if(!domain||!tenantId||!url||!anon)throw Error('Configuração de consulta indisponível.');
 const r=await fetcher(url.replace(/\/$/,'')+'/rest/v1/rpc/db_wl_deposit_limits_public_v113',{method:'POST',headers:{apikey:anon,'Content-Type':'application/json',...(anon.startsWith('eyJ')?{Authorization:'Bearer '+anon}:{})},body:JSON.stringify({p_domain:domain}),credentials:'omit',cache:'no-store',signal});
 if(!r.ok)throw Error('Não foi possível consultar os limites de depósito.');
 return parseLimits(await r.json(),domain,tenantId);
}
