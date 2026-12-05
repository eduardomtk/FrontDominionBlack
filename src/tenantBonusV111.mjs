// Authenticated promotional offers and grant lifecycle.
const ENDPOINT='https://bncqfvifoctxourqimul.supabase.co/functions/v1/wl-bonus-preview-v111';
const UUID=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
const money=v=>v!=null&&['number','string'].includes(typeof v)&&String(v).trim()!==''&&Number.isFinite(Number(v))&&Number(v)>=0&&Number.isSafeInteger(Math.round(Number(v)*100))&&Math.abs(Number(v)*100-Math.round(Number(v)*100))<.0001;
const asMoney=(o,keys)=>Object.fromEntries(keys.map(k=>[k,Number(o[k])]));
export async function tenantBonusCommand(scope,action,payload={},fetcher=fetch){
 if(!scope||!UUID.test(scope.tenantId||'')||!UUID.test(scope.userId||'')||typeof scope.domain!=='string'||!['BRL','USD','EUR'].includes(scope.currency)||!['preview','status','cancel'].includes(action))throw Error('Sessão inválida.');
 const session=scope.readSession();if(typeof session!=='string'||!/^[a-f0-9]{64}$/.test(session))throw Error('Sessão encerrada. Entre novamente.');
 const code=String(payload.code??'').trim().toUpperCase(),amount=Number(payload.amount);
 if(action==='preview'&&(!/^[A-Z0-9_-]{3,32}$/.test(code)||!money(payload.amount)||amount<=0))throw Error('Informe um código e valor válidos.');
 if(action==='cancel'&&!UUID.test(payload.grant_id||''))throw Error('Bônus inválido.');
 const r=await fetcher(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({tenant_id:scope.tenantId,domain:scope.domain,session,action,...(action==='preview'?{code,amount}:action==='cancel'?{grant_id:payload.grant_id}:{})}),credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(35000)});
 const v=await r.json().catch(()=>null);
 if(scope.readSession()!==session)throw Error('Sessão alterada.');
 if(!r.ok)throw Error(v?.error||'Não foi possível consultar o bônus.');
 if(v?.tenant_id!==scope.tenantId||v.user_id!==scope.userId||v.domain!==scope.domain||v.currency!==scope.currency||v.action!==action)throw Error('Resposta fora da corretora ou versão autenticada.');
 if(action==='cancel'){if(v.ok!==true)throw Error('Não foi possível cancelar o bônus.');return true;}
 if(typeof v.redemption_enabled!=='boolean')throw Error('Não foi possível confirmar o bônus.');
 if(action==='status'){
  if(v.active===null)return null;
  const a=v.active,keys=['deposit_amount','bonus_amount','rollover_target','rollover_progress'];
  if(!a||!UUID.test(a.id||'')||a.status!=='active'||a.currency!==scope.currency||typeof a.code!=='string'||!keys.every(k=>money(a[k]))||Number(a.rollover_progress)>Number(a.rollover_target)||(a.expires_at!==null&&!Number.isFinite(Date.parse(a.expires_at))))throw Error('Resposta de bônus ativo inválida.');
  return {...a,...asMoney(a,keys)};
 }
 if(v.valid===false)throw Error(typeof v.error==='string'?v.error:'Código indisponível nesta corretora.');
 const o=v.offer,keys=['bonus_percent','rollover_x','min_deposit','deposit_amount','bonus_amount','rollover_target'];
 if(v.valid!==true||!o||!UUID.test(o.id||'')||!Number.isSafeInteger(Number(o.revision))||Number(o.revision)<1||o.code!==code||!keys.every(k=>money(o[k]))||(o.max_deposit!==null&&!money(o.max_deposit))||Number(o.deposit_amount)!==amount||Number(o.bonus_percent)<=0||Number(o.bonus_percent)>100||Number(o.rollover_x)>100||amount<Number(o.min_deposit)||(o.max_deposit!==null&&amount>Number(o.max_deposit))||Number(o.bonus_amount)<=0||(o.starts_at!==null&&!Number.isFinite(Date.parse(o.starts_at)))||(o.expires_at!==null&&!Number.isFinite(Date.parse(o.expires_at))))throw Error('Resposta de código promocional inválida.');
 return {...o,...asMoney(o,keys),max_deposit:o.max_deposit===null?null:Number(o.max_deposit),redemption_enabled:v.redemption_enabled===true};
}
