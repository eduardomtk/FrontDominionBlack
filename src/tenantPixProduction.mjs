// White Label production-only transport. Credentials stay in the operational backend.
const ENDPOINT='https://bncqfvifoctxourqimul.supabase.co/functions/v1/wl-pix-wallet-v112';
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const PAYMENT=/^[1-9][0-9]{0,19}$/;
const STATES=new Set(['created','pending','review','approved','credited','rejected','cancelled','expired','refunded','charged_back']);
export const validProductionAmount=v=>typeof v==='number'&&Number.isFinite(v)&&v>0&&v<=999999999&&Math.abs(v*100-Math.round(v*100))<0.0001;
function checkScope(s){if(!s||!UUID.test(s.tenantId||'')||!UUID.test(s.userId||'')||typeof s.domain!=='string'||!['BRL','USD','EUR'].includes(s.currency)||typeof s.readSession!=='function')throw Error('Sessão inválida.');}
const storageKey=s=>`wl-pix-production:${s.tenantId}:${s.userId}`;
export function productionBonusChoice(offer){
 if(offer==null)return null;
 const id=offer.id,code=offer.code,revision=Number(offer.revision);
 if(!UUID.test(id||'')||typeof code!=='string'||!/^[A-Z0-9_-]{3,32}$/.test(code)||!Number.isSafeInteger(revision)||revision<1)throw Error('Código promocional inválido.');
 return {id,code,revision,accepted:true};
}
const sameBonus=(a,b)=>JSON.stringify(productionBonusChoice(a))===JSON.stringify(productionBonusChoice(b));
function storedOfferValid(o,amount){
 if(o==null)return true;
 productionBonusChoice(o);
 return o.redemption_enabled===true&&o.deposit_amount===amount&&validProductionAmount(o.bonus_amount)&&typeof o.bonus_percent==='number'&&o.bonus_percent>0&&o.bonus_percent<=100&&typeof o.rollover_x==='number'&&o.rollover_x>=0&&o.rollover_x<=100&&Number.isFinite(o.rollover_target)&&o.rollover_target>=0&&validProductionAmount(o.min_deposit)&&(o.max_deposit===null||validProductionAmount(o.max_deposit));
}
export function previousProductionRequest(s,storage=sessionStorage){checkScope(s);let v;try{v=JSON.parse(storage.getItem(storageKey(s))||'null');}catch{throw Error('Não foi possível recuperar a solicitação anterior.');}if(v!==null&&(!UUID.test(v.id||'')||!validProductionAmount(v.amount)||!['BRL','USD','EUR'].includes(v.currency)||!storedOfferValid(v.bonusOffer??null,v.amount)))throw Error('Solicitação anterior inválida.');return v;}
export function productionRequestKey(s,amount,storage=sessionStorage,randomUUID=()=>crypto.randomUUID(),bonusOffer=null){checkScope(s);if(!validProductionAmount(amount)||!storedOfferValid(bonusOffer,amount))throw Error('Valor inválido.');const v=previousProductionRequest(s,storage);if(v&&(v.amount!==amount||v.currency!==s.currency||!sameBonus(v.bonusOffer??null,bonusOffer)))throw Error('Existe uma solicitação pendente. Recupere-a com o mesmo valor e moeda.');const id=v?.id||randomUUID();storage.setItem(storageKey(s),JSON.stringify({id,amount,currency:s.currency,bonusOffer}));return {id,clear:()=>clearProductionRequest(s,id,storage)};}
export function clearProductionRequest(s,id,storage=sessionStorage){checkScope(s);try{if(previousProductionRequest(s,storage)?.id===id)storage.removeItem(storageKey(s));}catch{}}
export function productionReady(v){return v?.financial_enabled===true&&v?.production_configured===true&&v?.production_ready===true&&v?.selected_environment==='production'&&v?.configuration_error===null;}
export function describeProductionGateway(v){if(!v)return 'Não foi possível confirmar a configuração de produção.';if(!v.production_configured)return 'Gateway de produção não configurado nesta corretora. Contate o administrador.';if(!v.production_ready)return 'Gateway de produção indisponível ou não verificado.';if(!productionReady(v))return 'O servidor ainda não disponibilizou o processamento financeiro de produção.';return 'Mercado Pago disponível para depósitos de produção.';}
export const productionTerminal=v=>v?.credited===true||['rejected','cancelled','refunded','charged_back'].includes(v?.status);
export async function productionPixCommand(s,action,payload={},fetcher=fetch){
 checkScope(s);if(!['status','create','reconcile'].includes(action))throw Error('Ação inválida.');
 const session=s.readSession();if(typeof session!=='string'||!/^[a-f0-9]{64}$/.test(session))throw Error('Sessão encerrada. Entre novamente.');
 const body={tenant_id:s.tenantId,domain:s.domain,session,action};
 if(action==='create'){if(!UUID.test(payload.request_id||'')||!validProductionAmount(payload.amount))throw Error('Dados de depósito inválidos.');Object.assign(body,{environment:'production',request_id:payload.request_id,amount:payload.amount,...(payload.bonus?{bonus:productionBonusChoice(payload.bonus)}:{})});}
 if(action==='reconcile'){if(!UUID.test(payload.deposit_id||''))throw Error('Depósito inválido.');Object.assign(body,{environment:'production',deposit_id:payload.deposit_id});}
 const r=await fetcher(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(65000)});
 const v=await r.json().catch(()=>null);if(s.readSession()!==session)throw Error('Sessão alterada.');
 if(!r.ok)throw Error(typeof v?.error==='string'?v.error:'Não foi possível consultar o Pix.');
 if(v?.tenant_id!==s.tenantId||v.domain!==s.domain||v.user_id!==s.userId||v.currency!==s.currency||v.action!==action)throw Error('Resposta fora do escopo da sessão.');
 if(action==='status'){if(typeof v.production_configured!=='boolean'||typeof v.production_ready!=='boolean'||typeof v.financial_enabled!=='boolean'||(v.production_ready&&!v.production_configured))throw Error('Configuração de produção inválida.');return v;}
 if(v.environment!=='production'||v.financial_enabled!==true||typeof v.credited!=='boolean'||!UUID.test(v.deposit_id||'')||!UUID.test(v.request_id||'')||typeof v.payment_id!=='string'||!PAYMENT.test(v.payment_id)||!validProductionAmount(v.amount)||!validProductionAmount(v.pix_amount_brl)||!STATES.has(v.status)||v.credited!==(v.status==='credited')||!Number.isFinite(Date.parse(v.expires_at))||(action==='create'&&(v.request_id!==payload.request_id||v.amount!==payload.amount))||(action==='reconcile'&&v.deposit_id!==payload.deposit_id))throw Error('Resposta do pagamento divergente. Consulte o suporte antes de pagar.');
 const qr=v.qr;if(!qr||!(qr.payload===null||(typeof qr.payload==='string'&&qr.payload.length>0&&qr.payload.length<=4096))||!(qr.encodedImage===null||(typeof qr.encodedImage==='string'&&qr.encodedImage.length>0&&qr.encodedImage.length<=250000&&/^[A-Za-z0-9+/=]+$/.test(qr.encodedImage))))throw Error('Resposta Pix inválida.');
 if(action==='create'&&['created','pending'].includes(v.status)&&(!qr.payload||!qr.encodedImage))throw Error('QR Code não confirmado pelo servidor. Preserve a solicitação anterior.');
 return v;
}
