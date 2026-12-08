import {useCallback,useEffect,useRef,useState} from 'react';
import {realTradeCommand,toRealTrade} from './tenantRealTradeV110.mjs';

// Read requests are disposable. Submitted orders are never cancelled or replayed.
const NORMAL_POLL_MS=2500, DUE_POLL_MS=1000;
export function useTenantRealTradeV110(scope,selected,onResults){
 const [snapshot,setSnapshot]=useState(null),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 const current=useRef(null),inflight=useRef(null),live=useRef(false),generation=useRef(0),resultCallback=useRef(onResults),needsRefresh=useRef(false),clock=useRef(null);
 resultCallback.current=onResults;
 const run=useCallback(async(action='state',payload={},quiet=false)=>{
  if(!live.current)return null;
  const previous=inflight.current;
  if(previous&&(action==='state'||previous.action==='open')){
   if(action==='open')setError('Aguarde a confirmação da solicitação anterior.');
   return null;
  }
  if(action==='open'&&(!current.current?.enabled||needsRefresh.current)){
   setError('Atualize e confirme o estado da negociação real antes de operar.');return null;
  }
  const ticket={action,controller:action==='state'?new AbortController():null},gen=generation.current;
  const started=performance.now();
  inflight.current=ticket;
  // A background read must never hold up a new order. Ignore even a late response from that read.
  if(previous?.action==='state')previous.controller.abort();
  if(action==='open')setBusy(true);
  const valid=()=>live.current&&generation.current===gen&&inflight.current===ticket;
  try{
   const v=await realTradeCommand(scope,action,payload,undefined,ticket.controller?.signal);
   if(action==='open')console.debug('[TradeLatency] confirmação do servidor (ms)',Math.round(performance.now()-started));
   if(!valid())return null;
   const prev=current.current;
   if(!prev||v.server_ms>=prev.server_ms){
    const ids=new Set(prev?.active.map(t=>t.id)||[]);
    const closed=v.history.filter(t=>ids.has(t.id)&&['WIN','LOSS'].includes(t.result)).map(t=>({key:'real:'+t.id,result:toRealTrade(t)}));
    clock.current={server:v.server_ms,received:performance.now()};
    current.current=v;setSnapshot(v);
    if(closed.length)resultCallback.current(closed);
   }
   needsRefresh.current=false;
   if(!quiet||!prev)setError(v.enabled?'':'Negociação real ainda não habilitada nesta corretora.');
   return v;
  }catch(e){
   if(valid()){
    if(action==='open')needsRefresh.current=true;
    if(!quiet||!current.current)setError(action==='open'&&(!e.status||e.status>=500)?'Não foi possível confirmar a ordem. Atualize e confira as operações antes de tentar novamente.':e.message||'Negociação real indisponível.');
   }
   return null;
  }finally{
   if(inflight.current===ticket){inflight.current=null;if(live.current&&generation.current===gen&&action==='open')setBusy(false);}
  }
 },[scope]);
 useEffect(()=>{
  live.current=true;generation.current++;current.current=null;inflight.current=null;needsRefresh.current=false;clock.current=null;setSnapshot(null);setError('');setBusy(false);
  return()=>{live.current=false;generation.current++;if(inflight.current?.action==='state')inflight.current.controller.abort();inflight.current=null;};
 },[scope]);
 const activeCount=snapshot?.active.length||0;
 const expiryKey=(snapshot?.active||[]).map(t=>`${t.id}:${t.expires_at}`).sort().join('|');
 useEffect(()=>{
  if(!selected&&!activeCount)return;
  let stopped=false,timer=null,running=false;
  const delay=()=>{
   const c=clock.current;
   if(!c)return NORMAL_POLL_MS;
   const serverNow=c.server+Math.max(0,performance.now()-c.received);
   const expiries=(current.current?.active||[]).map(t=>Date.parse(t.expires_at)).filter(Number.isFinite);
   if(!expiries.length)return NORMAL_POLL_MS;
   const remaining=Math.min(...expiries)-serverNow;
   return remaining<=0?DUE_POLL_MS:Math.max(25,Math.min(NORMAL_POLL_MS,remaining));
  };
  const schedule=()=>{if(!stopped&&!document.hidden){clearTimeout(timer);timer=setTimeout(poll,delay());}};
  const poll=async()=>{
   if(stopped||document.hidden||running)return;
   clearTimeout(timer);running=true;
   try{await run('state',{},true);}finally{running=false;schedule();}
  };
  const wake=()=>{if(document.hidden){clearTimeout(timer);return;}void poll();};
  if(!current.current)void poll();else schedule();
  window.addEventListener('focus',wake);document.addEventListener('visibilitychange',wake);
  return()=>{stopped=true;clearTimeout(timer);window.removeEventListener('focus',wake);document.removeEventListener('visibilitychange',wake);};
 },[selected,activeCount,expiryKey,run]);
 const refresh=useCallback(()=>run('state'),[run]);
 const open=useCallback(t=>run('open',{request_id:crypto.randomUUID(),symbol:t.symbol,expiration_label:t.expirationLabel,direction:t.direction,amount:Number(t.amount)}),[run]);
 return {snapshot,error,busy,refresh,open};
}
