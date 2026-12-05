import {useEffect,useState} from 'react';
import {readTenantFinancial} from './tenantReadV109.mjs';
const FINANCIAL_REFRESH_EVENT='wl:financial-refresh';
// Short-lived memory only, isolated by auth reader, exact session and query scope.
// Cached responses are for display only; all actions still validate on the server.
const historyCache=new WeakMap();
const CACHE_TTL=30000;
function cacheFor(reader,session){
 if(!reader)return null;
 if(!session){historyCache.delete(reader);return null;}
 let entry=historyCache.get(reader);
 if(!entry||entry.session!==session){entry={session,rows:new Map()};historyCache.set(reader,entry);}
 return entry.rows;
}
function cachedHistory(reader,session,key){
 const rows=cacheFor(reader,session),entry=rows?.get(key);
 if(!entry)return null;
 if(Date.now()-entry.at>CACHE_TTL){rows.delete(key);return null;}
 return entry.data;
}
function rememberHistory(reader,session,key,data){
 const rows=cacheFor(reader,session);if(!rows)return;
 rows.delete(key);rows.set(key,{data,at:Date.now()});
 while(rows.size>8)rows.delete(rows.keys().next().value);
}
// Local invalidation only; never carries a token or a balance.
export function notifyTenantFinancialChanged(scope){
 if(!scope?.tenantId||!scope?.domain||!scope?.userId||!scope?.currency)return;
 const {tenantId,domain,userId,currency}=scope;
 window.dispatchEvent(new CustomEvent(FINANCIAL_REFRESH_EVENT,{detail:{tenantId,domain,userId,currency}}));
}
// A single in-flight request per view, abort on session/range changes, pause in hidden tabs.
export function useTenantReadV109(scope,{view='wallet',account='REAL',from=null,to=null,enabled=true,interval=3000}={}){
 const tenantId=scope?.tenantId,domain=scope?.domain,userId=scope?.userId,currency=scope?.currency,readSession=scope?.readSession;
 const key=enabled&&tenantId&&domain&&userId&&currency&&readSession?JSON.stringify([tenantId,domain,userId,currency,view,account,from,to]):null;
 const session=key?readSession():null;
 const validSession=typeof session==='string'&&/^[a-f0-9]{64}$/.test(session);
 const cached=view==='history'&&key&&validSession?cachedHistory(readSession,session,key):null;
 if(key&&!validSession)cacheFor(readSession,null);
 const [state,setState]=useState({key:null,session:null,data:null,error:'',loading:false});
 useEffect(()=>{
  if(!key)return;
  if(!validSession){setState({key,session,data:null,error:'Sessão encerrada. Entre novamente.',loading:false});return;}
  let live=true,busy=false,queued=false,timer=null;const controller=new AbortController();
  setState(s=>{const data=s.key===key&&s.session===session?s.data:(view==='history'&&validSession?cachedHistory(readSession,session,key):null);return {key,session,data,error:'',loading:!data};});
  const schedule=ms=>{clearTimeout(timer);if(live)timer=setTimeout(load,ms);};
  async function load(){
   if(!live||busy||readSession()!==session)return;
   if(document.hidden){schedule(15000);return;}
   busy=true;clearTimeout(timer);
   let delay=interval;
   try{const data=await readTenantFinancial({tenantId,domain,userId,currency,readSession},{view,account,from,to,signal:controller.signal});if(live&&readSession()===session){if(view==='history'&&validSession)rememberHistory(readSession,session,key,data);setState({key,session,data,error:'',loading:false});}}
   catch(e){delay=Math.max(interval,8000);if(live&&readSession()===session)setState(s=>({key,session,data:s.key===key&&s.session===session?s.data:null,error:e.message||'Consulta indisponível.',loading:false}));}
   finally{busy=false;const next=queued&&!document.hidden?0:delay;queued=false;schedule(next);}
  }
  const visible=()=>{if(!document.hidden){if(busy){queued=true;return;}clearTimeout(timer);void load();}};
  const changed=e=>{const d=e.detail;if((view==='wallet'||view==='history')&&d?.tenantId===tenantId&&d.domain===domain&&d.userId===userId&&d.currency===currency)visible();};
  window.addEventListener(FINANCIAL_REFRESH_EVENT,changed);window.addEventListener('focus',visible);document.addEventListener('visibilitychange',visible);void load();
  return()=>{live=false;controller.abort();clearTimeout(timer);window.removeEventListener(FINANCIAL_REFRESH_EVENT,changed);window.removeEventListener('focus',visible);document.removeEventListener('visibilitychange',visible);};
 },[key,session,validSession,tenantId,domain,userId,currency,readSession,view,account,from,to,interval]);
 return key&&state.key===key&&state.session===session?state:{key,data:cached,error:'',loading:!!key&&!cached};
}
