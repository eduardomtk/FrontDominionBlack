import {validSnapshot} from './tenantDemoV80.mjs';
const amount=v=>((typeof v==='number'||typeof v==='string'&&/^\d+(?:\.\d+)?$/.test(v))&&Number.isFinite(Number(v))&&Number(v)>=0)?Number(v):null;
export const sameScope=(r,a,d)=>!!r&&!!a?.id&&!!a?.tenant_id&&r.domain===d&&r.tenant_id===a.tenant_id&&r.user_id===a.id;
export function realWallet(account,domain){const c=account?.customer;if(!sameScope(c,account,domain)||c.financial_enabled!==false||!Array.isArray(c.wallets))return null;const rows=c.wallets.filter(w=>String(w?.account_type).toUpperCase()==='REAL');if(rows.length!==1)return null;const w=rows[0];if(w.currency!==account.currency)return null;const total=amount(w.balance),cash=amount(w.balance_cash),bonus=amount(w.balance_bonus);if(total===null||cash===null||bonus===null||Math.round(total*100)!==Math.round(cash*100)+Math.round(bonus*100))return null;return {balance:total,cash,bonus,currency:w.currency};}
export function confirmedDemo(s,a,d){return !!a&&validSnapshot(s,a,d)&&amount(s.balance)!==null&&amount(s.revision)!==null&&Number(s.revision)>=0;}
export function startupReady(s,a,d){return confirmedDemo(s,a,d)&&realWallet(a,d)!==null;}
export function accountPref(storage,domain,id){try{return (storage??window.localStorage).getItem('wl82-account:'+domain+':'+id)==='REAL'?'REAL':'DEMO';}catch{return 'DEMO';}}
export function saveAccountPref(storage,domain,id,type){if(!['REAL','DEMO'].includes(type))return;try{(storage??window.localStorage).setItem('wl82-account:'+domain+':'+id,type);}catch{}}
export const profileTab=t=>['perfil','dados','seguranca'].includes(t)?t:'perfil';
export const protectedPath=path=>['/traderoom','/trade','/deposit','/withdraw','/history','/wallet','/support','/profile','/account'].includes(path);
