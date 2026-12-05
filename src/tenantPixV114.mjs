// V11.4: server-selected gateway; only the existing sandbox payment flow is integrated.
// Production credentials and payment credits are never exposed to the browser.
const ENDPOINT='https://bncqfvifoctxourqimul.supabase.co/functions/v1/wl-pix-wallet-v112';
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const EMAIL=/^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/;
const PAYMENT=/^[1-9][0-9]{0,19}$/;
const STATES=['pending','approved','review','rejected','cancelled','refunded','charged_back'];
export const pixTestTerminal=status=>['approved','rejected','cancelled','refunded','charged_back'].includes(status);
export function validTestAmount(amount){return typeof amount==='number'&&Number.isFinite(amount)&&amount>=60&&amount<=500&&Math.abs(amount*100-Math.round(amount*100))<.000001;}
function checkScope(scope){if(!scope||!UUID.test(scope.tenantId||'')||!UUID.test(scope.userId||'')||typeof scope.domain!=='string'||!['BRL','USD','EUR'].includes(scope.currency)||typeof scope.readSession!=='function')throw Error('Sessão inválida.');}
function validEmail(email){return typeof email==='string'&&email.length<=254&&EMAIL.test(email)&&email===email.trim().toLowerCase();}
export function pixTestRequestKey(scope,amount,payerEmail,storage=sessionStorage,randomUUID=()=>crypto.randomUUID()){
 checkScope(scope);if(!validTestAmount(amount)||!validEmail(payerEmail))throw Error('Informe R$ 60 a R$ 500 e o e-mail do comprador de teste.');
 const key=`wl112-pix-test:${scope.tenantId}:${scope.userId}`;
 let previous=null;try{previous=JSON.parse(storage.getItem(key)||'null');}catch{throw Error('Não foi possível recuperar a solicitação anterior.');}
 if(previous&&(!UUID.test(previous.id||'')||!validTestAmount(previous.amount)||!validEmail(previous.payerEmail)))throw Error('Solicitação anterior inválida.');
 if(previous&&(previous.amount!==amount||previous.payerEmail!==payerEmail))throw Error('Existe uma solicitação pendente. Use o mesmo valor e comprador de teste para recuperá-la.');
 const id=previous?.id||randomUUID();storage.setItem(key,JSON.stringify({id,amount,payerEmail}));
 return {id,clear:()=>{try{const current=JSON.parse(storage.getItem(key)||'null');if(current?.id===id)storage.removeItem(key);}catch{}}};
}
export function clearPixTestRequest(scope,requestId,storage=sessionStorage){checkScope(scope);try{const key=`wl112-pix-test:${scope.tenantId}:${scope.userId}`;const current=JSON.parse(storage.getItem(key)||'null');if(current?.id===requestId)storage.removeItem(key);}catch{}}
export function previousPixTestRequest(scope,storage=sessionStorage){checkScope(scope);try{const previous=JSON.parse(storage.getItem(`wl112-pix-test:${scope.tenantId}:${scope.userId}`)||'null');return previous&&UUID.test(previous.id||'')&&validTestAmount(previous.amount)&&validEmail(previous.payerEmail)?previous:null;}catch{return null;}}
export function validatePixGatewayStatus(v,scope){
 if(!v||typeof v.test_ready!=='boolean'||typeof v.production_configured!=='boolean'||typeof v.production_ready!=='boolean'||typeof v.test_configured!=='boolean'||typeof v.email_verified!=='boolean'||(v.test_ready&&(!v.test_configured||!v.email_verified||scope.currency!=='BRL'))||(v.production_ready&&!v.production_configured))throw Error('Configuração inválida.');
 const selected=v.production_configured?'production':v.test_configured?'test':null;
 const error=selected===null?'PIX_CREDENTIALS_NOT_CONFIGURED':selected==='production'?(v.production_ready?'PIX_PRODUCTION_NOT_INTEGRATED':'PIX_PRODUCTION_NOT_READY'):v.test_ready?null:'PIX_TEST_NOT_READY';
 if(v.selected_environment!==selected||v.configuration_error!==error)throw Error('Configuração inválida.');
 return v;
}
export function describePixGateway(v){
 if(!v)return 'Não foi possível confirmar as credenciais. Atualize a configuração.';
 switch(v.configuration_error){
 case 'PIX_CREDENTIALS_NOT_CONFIGURED':return 'Nenhum gateway Mercado Pago de teste ou produção está configurado nesta corretora. Contate o administrador. (PIX_CREDENTIALS_NOT_CONFIGURED)';
 case 'PIX_PRODUCTION_NOT_READY':return 'Gateway de produção configurado, porém indisponível ou não verificado. Verifique a configuração no Admin. (PIX_PRODUCTION_NOT_READY)';
 case 'PIX_PRODUCTION_NOT_INTEGRATED':return 'Gateway de produção configurado e verificado, mas a geração de Pix real ainda não está integrada. Nenhuma cobrança foi criada. (PIX_PRODUCTION_NOT_INTEGRATED)';
 case 'PIX_TEST_NOT_READY':return 'Produção não configurada. Gateway de teste indisponível ou conta BRL sem e-mail verificado. (PIX_TEST_NOT_READY)';
 case null:return 'Produção não configurada. Ambiente TESTE selecionado. Use somente conta compradora de teste. Nenhum saldo ou bônus real será creditado.';
 default:return 'Status do gateway desconhecido. Atualize a configuração.';
 }
}
export async function tenantPixCommand(scope,action,payload={},fetcher=fetch){
 checkScope(scope);if(!['status','create','reconcile'].includes(action))throw Error('Ação inválida.');
 const session=scope.readSession();if(typeof session!=='string'||!/^[a-f0-9]{64}$/.test(session))throw Error('Sessão encerrada. Entre novamente.');
 const body={tenant_id:scope.tenantId,domain:scope.domain,session,action};
 if(action==='create'){
  if(scope.currency!=='BRL'||!UUID.test(payload.request_id||'')||!validTestAmount(payload.amount)||!validEmail(payload.payer_email))throw Error('Dados de homologação inválidos.');
  Object.assign(body,{environment:'test',request_id:payload.request_id,amount:payload.amount,payer_email:payload.payer_email});
 }else if(action==='reconcile'){
  if(!UUID.test(payload.deposit_id||''))throw Error('Depósito inválido.');Object.assign(body,{environment:'test',deposit_id:payload.deposit_id});
 }
 const r=await fetcher(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(65000)});
 const v=await r.json().catch(()=>null);
 if(scope.readSession()!==session)throw Error('Sessão alterada.');
 if(!r.ok)throw Error(v?.error||'Não foi possível consultar o Pix.');
 if(v?.tenant_id!==scope.tenantId||v.domain!==scope.domain||v.user_id!==scope.userId||v.currency!==scope.currency||v.action!==action||v.financial_enabled!==false)throw Error('Resposta fora da sessão ou do ambiente autorizado.');
 if(action==='status'){
  return validatePixGatewayStatus(v,scope);
 }
 if(v.environment!=='test'||v.credited!==false||!UUID.test(v.deposit_id||'')||!UUID.test(v.request_id||'')||typeof v.payment_id!=='string'||!PAYMENT.test(v.payment_id)||!validTestAmount(v.amount)||!STATES.includes(v.status)||!Number.isFinite(Date.parse(v.expires_at))||(action==='create'&&(v.request_id!==payload.request_id||v.amount!==payload.amount))||(action==='reconcile'&&v.deposit_id!==payload.deposit_id))throw Error('Pagamento divergente. Nenhum crédito confirmado.');
 const qr=v.qr||{};if(qr.payload!==null&&(typeof qr.payload!=='string'||qr.payload.length>4096)||qr.encodedImage!==null&&(typeof qr.encodedImage!=='string'||qr.encodedImage.length>250000||!/^[A-Za-z0-9+/=]+$/.test(qr.encodedImage)))throw Error('Resposta Pix inválida.');
 return v;
}
