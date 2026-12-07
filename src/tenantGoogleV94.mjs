const TOKEN = /^[a-f0-9]{64}$/;
export const GOOGLE_CALLBACK = "/auth/google/callback";
export const GOOGLE_ENDPOINT = "https://beursdyetpergapvpxco.supabase.co/functions/v1/wl-auth-google-v94";
export const randomHex = () => Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,"0")).join("");
export async function challengeFor(verifier) {
  if (!TOKEN.test(verifier)) throw Error("Invalid PKCE verifier");
  const bytes = new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(verifier)));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
}
export const flowKey = domain => "wl-google-v94:"+domain;
export function saveFlow(storage,domain,flow) {
  if (!TOKEN.test(flow.state)||!TOKEN.test(flow.binding)||!TOKEN.test(flow.verifier)||!["login","signup"].includes(flow.purpose)) throw Error("Solicitação Google inválida.");
  storage.setItem(flowKey(domain),JSON.stringify({...flow,domain,createdAt:Date.now()}));
}
export function consumeFlow(storage,domain,state,now=Date.now()) {
  const key=flowKey(domain),raw=storage.getItem(key);
  if(!raw) throw Error("Solicitação Google não encontrada. Reinicie o acesso.");
  let f;
  try{f=JSON.parse(raw);}catch{storage.removeItem(key);throw Error("Solicitação Google inválida.");}
  if(!TOKEN.test(state||"")||f.domain!==domain||f.state!==state||!TOKEN.test(f.binding||"")||!TOKEN.test(f.verifier||"")||!["login","signup"].includes(f.purpose)||!Number.isFinite(f.createdAt)||now<f.createdAt||now-f.createdAt>600000) throw Error("Solicitação Google inválida ou expirada. Reinicie o acesso.");
  storage.removeItem(key);
  return f;
}
export function safeGoogleUrl(value,state,domain) {
  const u=new URL(value);
  if(u.origin!=="https://accounts.google.com"||u.pathname!=="/o/oauth2/v2/auth"||u.username||u.password||u.searchParams.get("state")!==state||!TOKEN.test(state||"")||u.searchParams.get("redirect_uri")!=="https://"+domain+GOOGLE_CALLBACK||u.searchParams.get("response_type")!=="code"||u.searchParams.get("code_challenge_method")!=="S256") throw Error("Endereço Google inválido.");
  return u.href;
}
