import {useEffect,useState} from 'react';
import {readTenantFinancial} from './tenantReadV109.mjs';
const FINANCIAL_REFRESH_EVENT='wl:financial-refresh';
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
 const [state,setState]=useState({key:null,data:null,error:'',loading:false});
 useEffect(()=>{
  if(!key)return;
  let live=true,busy=false,queued=false,timer=null;const controller=new AbortController();
  setState({key,data:null,error:'',loading:true});
  const schedule=ms=>{clearTimeout(timer);if(live)timer=setTimeout(load,ms);};
  async function load(){
   if(!live||busy)return;
   if(document.hidden){schedule(15000);return;}
   busy=true;clearTimeout(timer);
   let delay=interval;
   try{const data=await readTenantFinancial({tenantId,domain,userId,currency,readSession},{view,account,from,to,signal:controller.signal});if(live)setState({key,data,error:'',loading:false});}
   catch(e){delay=Math.max(interval,8000);if(live)setState(s=>({key,data:s.key===key?s.data:null,error:e.message||'Consulta indisponível.',loading:false}));}
   finally{busy=false;const next=queued&&!document.hidden?0:delay;queued=false;schedule(next);}
  }
  const visible=()=>{if(!document.hidden){if(busy){queued=true;return;}clearTimeout(timer);void load();}};
  const changed=e=>{const d=e.detail;if((view==='wallet'||view==='history')&&d?.tenantId===tenantId&&d.domain===domain&&d.userId===userId&&d.currency===currency)visible();};
  window.addEventListener(FINANCIAL_REFRESH_EVENT,changed);window.addEventListener('focus',visible);document.addEventListener('visibilitychange',visible);void load();
  return()=>{live=false;controller.abort();clearTimeout(timer);window.removeEventListener(FINANCIAL_REFRESH_EVENT,changed);window.removeEventListener('focus',visible);document.removeEventListener('visibilitychange',visible);};
 },[key,tenantId,domain,userId,currency,readSession,view,account,from,to,interval]);
 return key&&state.key===key?state:{key,data:null,error:'',loading:!!key};
}
