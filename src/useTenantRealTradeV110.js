import {useCallback,useEffect,useRef,useState} from 'react';
import {realTradeCommand,toRealTrade} from './tenantRealTradeV110.mjs';
// One request at a time. State refreshes never resubmit an order.
export function useTenantRealTradeV110(scope,selected,onResults){
 const [snapshot,setSnapshot]=useState(null),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 const current=useRef(null),inflight=useRef(null),live=useRef(false),generation=useRef(0),resultCallback=useRef(onResults),needsRefresh=useRef(false);
 resultCallback.current=onResults;
 const run=useCallback(async(action='state',payload={},quiet=false)=>{
  if(!live.current)return null;
  if(inflight.current){if(action==='open')setError('Aguarde a confirmação da solicitação anterior.');return null;}
  if(action==='open'&&(!current.current?.enabled||needsRefresh.current)){setError('Atualize e confirme o estado da negociação real antes de operar.');return null;}
  const ticket=Symbol(),gen=generation.current;inflight.current=ticket;setBusy(true);
  try{
   const v=await realTradeCommand(scope,action,payload);
   if(!live.current||generation.current!==gen)return null;
   const prev=current.current;
   if(!prev||v.server_ms>=prev.server_ms){
    const ids=new Set(prev?.active.map(t=>t.id)||[]);
    const closed=v.history.filter(t=>ids.has(t.id)&&['WIN','LOSS'].includes(t.result)).map(t=>({key:'real:'+t.id,result:toRealTrade(t)}));
    if(closed.length)resultCallback.current(closed);
    current.current=v;setSnapshot(v);
   }
   needsRefresh.current=false;
   if(!quiet||!prev)setError(v.enabled?'':'Negociação real ainda não habilitada nesta corretora.');
   return v;
  }catch(e){
   if(live.current&&generation.current===gen){
    if(action==='open')needsRefresh.current=true;
    if(!quiet||!current.current)setError(action==='open'&&(!e.status||e.status>=500)?'Não foi possível confirmar a ordem. Atualize e confira as operações antes de tentar novamente.':e.message||'Negociação real indisponível.');
   }
   return null;
  }finally{if(inflight.current===ticket){inflight.current=null;if(live.current&&generation.current===gen)setBusy(false);}}
 },[scope]);
 useEffect(()=>{live.current=true;generation.current++;current.current=null;inflight.current=null;needsRefresh.current=false;setSnapshot(null);setError('');setBusy(false);return()=>{live.current=false;generation.current++;};},[scope]);
 useEffect(()=>{
  if(!selected&&!snapshot?.active.length)return;
  let stopped=false;
  const poll=()=>{if(!stopped&&!document.hidden)void run('state',{},true);};
  poll();const timer=setInterval(poll,2500);window.addEventListener('focus',poll);document.addEventListener('visibilitychange',poll);
  return()=>{stopped=true;clearInterval(timer);window.removeEventListener('focus',poll);document.removeEventListener('visibilitychange',poll);};
 },[selected,Boolean(snapshot?.active.length),run]);
 const refresh=useCallback(()=>run('state'),[run]);
 const open=useCallback(t=>run('open',{request_id:crypto.randomUUID(),symbol:t.symbol,expiration_label:t.expirationLabel,direction:t.direction,amount:Number(t.amount)}),[run]);
 return {snapshot,error,busy,refresh,open};
}
