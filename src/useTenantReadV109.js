import {useEffect,useState} from 'react';
import {readTenantFinancial} from './tenantReadV109.mjs';
// A single in-flight request per view, abort on session/range changes, pause in hidden tabs.
export function useTenantReadV109(scope,{view='wallet',account='REAL',from=null,to=null,enabled=true,interval=3000}={}){
 const tenantId=scope?.tenantId,domain=scope?.domain,userId=scope?.userId,currency=scope?.currency,readSession=scope?.readSession;
 const key=enabled&&tenantId&&domain&&userId&&currency&&readSession?JSON.stringify([tenantId,domain,userId,currency,view,account,from,to]):null;
 const [state,setState]=useState({key:null,data:null,error:'',loading:false});
 useEffect(()=>{
  if(!key)return;
  let live=true,busy=false,timer=null;const controller=new AbortController();
  setState({key,data:null,error:'',loading:true});
  const schedule=ms=>{clearTimeout(timer);if(live)timer=setTimeout(load,ms);};
  async function load(){
   if(!live||busy)return;
   if(document.hidden){schedule(15000);return;}
   busy=true;clearTimeout(timer);
   let delay=interval;
   try{const data=await readTenantFinancial({tenantId,domain,userId,currency,readSession},{view,account,from,to,signal:controller.signal});if(live)setState({key,data,error:'',loading:false});}
   catch(e){delay=Math.max(interval,8000);if(live)setState(s=>({key,data:s.key===key?s.data:null,error:e.message||'Consulta indisponível.',loading:false}));}
   finally{busy=false;schedule(delay);}
  }
  const visible=()=>{if(!document.hidden){clearTimeout(timer);void load();}};
  window.addEventListener('focus',visible);document.addEventListener('visibilitychange',visible);void load();
  return()=>{live=false;controller.abort();clearTimeout(timer);window.removeEventListener('focus',visible);document.removeEventListener('visibilitychange',visible);};
 },[key,tenantId,domain,userId,currency,readSession,view,account,from,to,interval]);
 return key&&state.key===key?state:{key,data:null,error:'',loading:!!key};
}
