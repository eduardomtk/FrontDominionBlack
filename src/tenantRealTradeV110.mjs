// Real trades: only the authenticated server decides prices, expiry, payout and settlement.
const ENDPOINT='https://bncqfvifoctxourqimul.supabase.co/functions/v1/wl-real-trade-v110';
const uuid=v=>typeof v==='string'&&/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(v);
const number=v=>(typeof v==='number'||typeof v==='string'&&v.trim()!=='')&&Number.isFinite(Number(v));
const cents=v=>number(v)&&Number(v)>=0&&Number.isSafeInteger(Math.round(Number(v)*100))&&Math.abs(Number(v)*100-Math.round(Number(v)*100))<0.00001;
const positive=v=>number(v)&&Number(v)>0;
const date=v=>typeof v==='string'&&Number.isFinite(Date.parse(v));
const labels=['M1','M5','M15'];
export function validateRealState(v,scope){
 if(!v||v.tenant_id!==scope.tenantId||v.user_id!==scope.userId||v.domain!==scope.domain||v.currency!==scope.currency||v.account!=='REAL'||typeof v.enabled!=='boolean'||!Number.isSafeInteger(Number(v.server_ms)))throw Error('Resposta de negociação fora do escopo autenticado.');
 if(![v.balance,v.cash,v.bonus].every(cents)||Math.round(Number(v.balance)*100)!==Math.round(Number(v.cash)*100)+Math.round(Number(v.bonus)*100))throw Error('Saldo real inválido.');
 const valid=t=>t&&uuid(t.id)&&typeof t.symbol==='string'&&/^[A-Z0-9]{3,15}$/.test(t.symbol)&&labels.includes(t.expiration_label)&&labels.includes(t.timeframe)&&['CALL','PUT'].includes(t.direction)&&cents(t.amount)&&Number(t.amount)>0&&number(t.payout)&&Number(t.payout)>=0&&Number(t.payout)<=1&&positive(t.open_price)&&date(t.opened_at)&&date(t.expires_at)&&Date.parse(t.expires_at)>Date.parse(t.opened_at);
 if(!Array.isArray(v.active)||!v.active.every(t=>valid(t)&&['open','review'].includes(t.state))||!Array.isArray(v.history)||v.history.length>100||!v.history.every(t=>valid(t)&&['WIN','LOSS','REFUND'].includes(t.result)&&date(t.closed_at)&&Date.parse(t.closed_at)>=Date.parse(t.expires_at)&&number(t.profit)&&(t.result==='REFUND'?t.close_price===null:positive(t.close_price))))throw Error('Operações reais inválidas.');
 const ids=[...v.active,...v.history].map(t=>t.id);if(new Set(ids).size!==ids.length)throw Error('Operações duplicadas na resposta.');
 return {...v,balance:Number(v.balance),cash:Number(v.cash),bonus:Number(v.bonus),server_ms:Number(v.server_ms)};
}
export async function realTradeCommand(scope,action,payload={},fetcher=fetch,readSignal){
 if(!uuid(scope?.tenantId)||!uuid(scope?.userId)||!['state','open'].includes(action))throw Error('Escopo de negociação inválido.');
 const session=scope.readSession();if(typeof session!=='string'||!/^[a-f0-9]{64}$/.test(session))throw Error('Sessão encerrada. Entre novamente.');
 const body={tenant_id:scope.tenantId,domain:scope.domain,session,action,payload:{}};
 if(action==='open'){
  const {request_id,symbol,expiration_label,direction,amount}=payload;
  if(!uuid(request_id)||typeof symbol!=='string'||!/^[A-Z0-9]{3,15}$/.test(symbol)||!labels.includes(expiration_label)||!['CALL','PUT'].includes(direction)||typeof amount!=='number'||!cents(amount)||amount<5||amount>5000)throw Error('Ordem inválida.');
  body.payload={request_id,symbol,expiration_label,direction,amount};
 }
 const r=await fetcher(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),credentials:'omit',cache:'no-store',signal:action==='state'&&readSignal?AbortSignal.any([readSignal,AbortSignal.timeout(60000)]):AbortSignal.timeout(60000)});
 const v=await r.json().catch(()=>null);if(!r.ok)throw Object.assign(Error(typeof v?.error==='string'?v.error:'Serviço de negociação indisponível.'),{status:r.status});
 if(scope.readSession()!==session)throw Error('Resposta fora da sessão autenticada.');
 return validateRealState(v,scope);
}
export function toRealTrade(t){return {id:t.id,tradeId:t.id,symbol:t.symbol,asset:t.symbol,timeframe:t.timeframe,expirationLabel:t.expiration_label,direction:t.direction,amount:Number(t.amount),payout:Number(t.payout),openPrice:Number(t.open_price),closePrice:t.close_price==null?null:Number(t.close_price),expirationTime:Date.parse(t.expires_at),expiresAt:Date.parse(t.expires_at),openedAt:Date.parse(t.opened_at),timestamp:Date.parse(t.closed_at||t.opened_at),closedAt:t.closed_at?Date.parse(t.closed_at):null,account:'REAL',status:t.result?'CLOSED':'OPEN',result:t.result,profit:Number(t.profit||0)};}
