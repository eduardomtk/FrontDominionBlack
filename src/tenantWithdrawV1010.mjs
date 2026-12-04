// Manual Pix withdrawal: identity comes exclusively from the authenticated session.
const ENDPOINT='https://beursdyetpergapvpxco.supabase.co/functions/v1/wl-withdraw-central-v1010';
const uuid=v=>typeof v==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);
const money=v=>v!=null&&Number.isFinite(Number(v))&&Number(v)>=0&&Number.isSafeInteger(Math.round(Number(v)*100))&&Math.abs(Number(v)*100-Math.round(Number(v)*100))<.00001;
export async function tenantWithdrawCommand(scope,action,payload={},fetcher=fetch){
 if(!scope||!uuid(scope.tenantId)||!uuid(scope.userId)||!['limits','request','cancel'].includes(action))throw Error('Sessão inválida.');
 const session=scope.readSession();if(typeof session!=='string'||!/^[a-f0-9]{64}$/.test(session))throw Error('Sessão encerrada. Entre novamente.');
 const r=await fetcher(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({mode:'customer',tenant_id:scope.tenantId,domain:scope.domain,session,action,payload}),credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(45000)});
 const v=await r.json().catch(()=>null);if(!r.ok)throw Object.assign(Error(v?.error||'Não foi possível concluir a solicitação.'),{status:r.status});
 if(v?.tenant_id!==scope.tenantId||v.user_id!==scope.userId||v.domain!==scope.domain||v.mode!=='customer'||v.action!==action||v.ok!==true||scope.readSession()!==session)throw Error('Resposta fora da sessão autenticada.');
 if(action==='limits'){
  if(v.currency!==scope.currency||typeof v.eligible!=='boolean'||!['cash','bonus','locked_cash','withdrawable_cash'].every(k=>money(v[k]))||Number(v.withdrawable_cash)>Number(v.cash)||(!v.eligible&&Number(v.withdrawable_cash)!==0))throw Error('Limites inválidos.');
  return {...v,...Object.fromEntries(['cash','bonus','locked_cash','withdrawable_cash'].map(k=>[k,Number(v[k])]))};
 }
 if(!uuid(v.id)||(action==='cancel'&&v.id!==payload.id)||!['reserved','review','approved','processing','paid','rejected','cancelled','failed','refunded','requested'].includes(v.status)||!Number.isSafeInteger(v.revision))throw Error('Solicitação não confirmada.');
 return v;
}
export function withdrawalRequestKey(scope,amount,storage=sessionStorage,randomUUID=()=>crypto.randomUUID()){
 if(!money(amount)||Number(amount)<100)throw Error('Valor de saque inválido.');
 const key=`wl1010-withdraw:${scope.tenantId}:${scope.userId}`;
 let previous=null;try{previous=JSON.parse(storage.getItem(key)||'null');}catch{throw Error('Não foi possível recuperar a solicitação anterior.');}
 if(previous&&(!uuid(previous.id)||!money(previous.amount)))throw Error('Solicitação anterior inválida.');
 if(previous&&previous.amount!==Number(amount))throw Error('Confirme a solicitação anterior antes de solicitar outro valor.');
 const id=previous?.id||randomUUID();storage.setItem(key,JSON.stringify({id,amount:Number(amount)}));
 return {id,clear:()=>{try{const current=JSON.parse(storage.getItem(key)||'null');if(current?.id===id)storage.removeItem(key);}catch{}}};
}
