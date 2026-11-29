const deny=()=>{throw new Error('Serviço legado não disponível nesta corretora.');};
export const blockedLegacyClient=Object.freeze({from:deny,rpc:deny,channel:deny,removeChannel:deny,auth:Object.freeze({getUser:deny,getSession:deny,signInWithPassword:deny,updateUser:deny}),storage:Object.freeze({from:deny}),functions:Object.freeze({invoke:deny})});
export function catalogModel(raw,receivedAt=Date.now()){
 if(!raw||!Number.isFinite(Number(raw.server_ms))||!Array.isArray(raw.configs)||raw.configs.length>500)throw Error('Catálogo inválido');
 const configs=new Map();for(const c of raw.configs){if(!/^[A-Z0-9]{3,15}$/.test(c?.symbol||''))continue;if(typeof c.enabled!=='boolean'||typeof c.open_state?.isOpen!=='boolean'||!Number.isFinite(Number(c.payout))||Number(c.payout)<0||Number(c.payout)>1||configs.has(c.symbol))throw Error('Catálogo inválido');configs.set(c.symbol,c);}
 return {configs,receivedAt,serverMs:Number(raw.server_ms)};
}
export function marketView(snapshot,now=Date.now()){
 const ready=!!snapshot&&now-snapshot.receivedAt>=0&&now-snapshot.receivedAt<15000;const configs=snapshot?.configs||new Map();
 const getConfig=s=>configs.get(String(s||'').replace('/','').toUpperCase())||null;
 const getOpenState=s=>{const c=getConfig(s);return ready&&c?.enabled===true?c.open_state:{isOpen:false,reason:ready?'disabled':'unavailable'};};
 const getPayoutRate=(s,fb=.92)=>getConfig(s)?Number(getConfig(s).payout):fb;
 return {loading:!ready,configs,getConfig,getOpenState,getPayoutRate,getPayoutPct:(s,fb=92)=>Math.round(getPayoutRate(s,fb/100)*100),getSessions:()=>[],serverNow:new Date(ready?snapshot.serverMs+now-snapshot.receivedAt:now)};
}
export function pickOpenSymbol(market,current){if(market.loading||market.getOpenState(current).isOpen)return null;return ['EURUSD','BTCUSD',...market.configs.keys()].find(s=>market.getOpenState(s).isOpen)||null;}
export function validProfile(r,account,domain){return !!r&&r.tenant_id===account.tenant_id&&r.domain===domain&&r.user_id===account.id&&!!r.details&&typeof r.details==='object'&&!Array.isArray(r.details)&&(r.avatar===null||typeof r.avatar==='string'&&r.avatar.startsWith('data:image/jpeg;base64,')&&r.avatar.length<=260000);}
export function jpegData(blob){if(!blob||blob.type!=='image/jpeg'||blob.size>190000)throw Error('Imagem JPEG muito grande.');return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onerror=()=>reject(Error('Imagem inválida'));reader.onload=()=>resolve(reader.result);reader.readAsDataURL(blob);});}
