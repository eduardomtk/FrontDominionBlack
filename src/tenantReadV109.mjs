// Read only. Scope is checked by central auth and verified again on return.
const endpoint='https://beursdyetpergapvpxco.supabase.co/functions/v1/wl-read-central-v100';
const currencies=new Set(['BRL','USD','EUR']);
const finite=v=>(typeof v==='number'||typeof v==='string'&&v.trim()!=='')&&Number.isFinite(Number(v));
const money=v=>finite(v)&&Number(v)>=0&&Number.isSafeInteger(Math.round(Number(v)*100))&&Math.abs(Number(v)*100-Math.round(Number(v)*100))<.00001;
const date=v=>typeof v==='string'&&Number.isFinite(Date.parse(v));
const uuid=v=>typeof v==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);
export function validateTenantRead(v,scope,view,account){
 if(!v||v.tenant_id!==scope.tenantId||v.user_id!==scope.userId||v.domain!==scope.domain||v.mode!=='customer'||v.view!==view||v.account!==account||v.financial_enabled!==false)throw Error('Resposta financeira de escopo inválido.');
 const w=v.wallet;
 if(!w||!currencies.has(w.currency)||w.currency!==scope.currency||!money(w.balance)||!money(w.cash)||!money(w.bonus)||Math.round(Number(w.balance)*100)!==Math.round(Number(w.cash)*100)+Math.round(Number(w.bonus)*100)||!date(w.updated_at))throw Error('Carteira inválida.');
 const arr=(name,test)=>{if(!Array.isArray(v[name])||v[name].length>500||v[name].some(r=>!r||!uuid(r.id)||!date(r.created_at)||!test(r)))throw Error('Histórico inválido.');};
 if(view!=='wallet')arr('trades',r=>r.account_type===account&&currencies.has(r.currency)&&money(r.amount)&&Number(r.amount)>0&&money(r.payout)&&finite(r.profit)&&finite(r.payout_rate)&&Number(r.payout_rate)>=0&&Number(r.payout_rate)<=1&&typeof r.symbol==='string'&&['CALL','PUT'].includes(r.direction)&&['WIN','LOSS','REFUND','TIE','DRAW'].includes(r.result)&&date(r.opened_at)&&date(r.expires_at)&&date(r.closed_at)&&finite(r.open_price)&&(r.close_price===null||finite(r.close_price)));
 if(view==='history'){
  for(const key of ['deposits','withdrawals'])arr(key,r=>currencies.has(r.currency)&&money(r.amount)&&Number(r.amount)>0&&typeof r.status==='string');
  arr('adjustments',r=>currencies.has(r.currency_snapshot)&&finite(r.delta)&&(r.kind==='ADMIN_CREDIT'&&Number(r.delta)>0||r.kind==='ADMIN_DEBIT'&&Number(r.delta)<0));
 }
 return {...v,wallet:{currency:w.currency,balance:Number(w.balance),cash:Number(w.cash),bonus:Number(w.bonus),updated_at:w.updated_at}};
}
export async function readTenantFinancial(scope,{view='wallet',account='REAL',from=null,to=null,signal}={}){
 const token=scope.readSession();if(typeof token!=='string'||!/^[a-f0-9]{64}$/.test(token))throw Error('Sessão encerrada. Entre novamente.');
 const timeout=AbortSignal.timeout(40000);
 const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({mode:'customer',tenant_id:scope.tenantId,domain:scope.domain,session:token,view,account,from,to}),credentials:'omit',cache:'no-store',signal:signal?AbortSignal.any([signal,timeout]):timeout});
 if(!r.ok)throw Error(r.status===401?'Sessão inválida. Entre novamente.':'Consulta financeira indisponível.');
 const data=await r.json();
 if(scope.readSession()!==token)throw Error('Sessão alterada.');
 return validateTenantRead(data,scope,view,account);
}
export function toTenantTrade(row){return {id:row.id,symbol:row.symbol,asset:row.symbol,timeframe:row.timeframe,expirationLabel:row.expiration_label,direction:row.direction,amount:Number(row.amount),payout:Number(row.payout_rate),openPrice:Number(row.open_price),closePrice:row.close_price===null?null:Number(row.close_price),expirationTime:Date.parse(row.expires_at),expiresAt:Date.parse(row.expires_at),openedAt:Date.parse(row.opened_at),timestamp:Date.parse(row.closed_at),closedAt:Date.parse(row.closed_at),account:row.account_type,status:'CLOSED',result:row.result==='TIE'||row.result==='DRAW'?'REFUND':row.result,profit:Number(row.profit)};}
export function tenantHistoryRows(data,mappers){
 const {deposit,withdraw,op,adjust}=mappers;
 return [...data.deposits.map(r=>{const row=deposit(r.status==='created'?{...r,status:'pending'}:r);return r.status==='approved'&&!r.credited?{...row,status:'Aguardando crédito',statusKind:'pending'}:row;}),...data.withdrawals.map(r=>{const row=withdraw(r);return ['requested','reserved','approved','processing','review'].includes(r.status)?{...row,status:'Em análise',statusKind:'pending',canCancel:['reserved','review'].includes(r.status)}:row;}),...data.trades.map(r=>{const row=op(r);return r.result==='REFUND'?{...row,status:'Reembolsada'}:row;}),...data.adjustments.map(r=>{const row=adjust(r);return {...row,method:'Ajuste de saldo'};})];
}
