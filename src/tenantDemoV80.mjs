// Virtual account only. Browser quotes are not authoritative financial evidence.
export function quoteFor(store,symbol,timeframe){
 const tick=store.pairs?.[`${symbol}|${timeframe}`]?.lastTick;
 const price=Number(tick?.bid),sec=Number(tick?.time);
 if(!Number.isFinite(price)||price<=0||!Number.isFinite(sec)||sec<=0)return null;
 const ms=sec>=1e12?sec:sec*1000;
 return {price,ms};
}
export function freshQuote(q,now){return !!q&&Number.isFinite(now)&&q.ms<=now+2000&&q.ms>=now-8000;}
export function expiryQuote(q,expires,now){return !!q&&now>=expires&&q.ms>=expires&&q.ms<=expires+10000&&q.ms<=now+2000&&now<=expires+20000;}
export function validSnapshot(s,account,domain){return !!s&&s.virtual_only===true&&s.domain===domain&&s.user_id===account.id&&s.tenant_id===account.tenant_id&&s.currency===account.currency&&Number.isFinite(Number(s.balance))&&Number(s.balance)>=0&&Number.isSafeInteger(Number(s.revision))&&Array.isArray(s.active)&&s.active.length<=3&&Array.isArray(s.history);}
export function toTrade(row){return {id:row.id,symbol:row.symbol,asset:row.symbol,timeframe:row.timeframe,expirationLabel:row.expiration_label,direction:row.direction,amount:Number(row.amount),payout:Number(row.payout),openPrice:Number(row.open_price),closePrice:row.close_price==null?null:Number(row.close_price),expirationTime:Date.parse(row.expires_at),expiresAt:Date.parse(row.expires_at),openedAt:Date.parse(row.opened_at),timestamp:Date.parse(row.closed_at||row.opened_at),closedAt:row.closed_at?Date.parse(row.closed_at):null,account:'DEMO',status:row.result?'CLOSED':'OPEN',result:row.result,profit:Number(row.profit||0)};}
