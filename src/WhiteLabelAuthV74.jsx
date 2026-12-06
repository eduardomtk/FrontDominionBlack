import React,{useState,useEffect,useRef,useCallback,lazy,Suspense} from 'react';
import {BrowserRouter,Routes,Route,Link,Navigate,useNavigate,useLocation} from 'react-router-dom';
import './i18n/i18n.js';
import './index.css';
import {setLocale as storeLocale} from './i18n/locale';
import i18n from './i18n/i18n';
import {TenantMark,tenantTheme} from './TenantBrandV75.jsx';
import LandingPage from './pages/LandingPage.jsx';
import Register from './pages/RegisterPageView.jsx';
import Login from './pages/LoginPageView.jsx';
import Forgot from './pages/ForgotPasswordPageView.jsx';
import Reset from './pages/ResetPasswordPageView.jsx';
import AuthLayout from './layouts/AuthLayout.jsx';
import profileStyles from './components/WalletModal/ProfileModal.module.css';
import './tenantV75.css';
import './whiteLabelV74.css';
import './tenantV77.css';
import TenantLoading from './TenantLoadingV75.jsx';
import {protectedPath} from './tenantStartupV82.mjs';
let tradeImport;
const preloadTrade=()=>tradeImport||(tradeImport=import('./TenantTradeV80.jsx').catch(e=>{tradeImport=null;throw e;}));
const TenantTrade=lazy(preloadTrade);
if(protectedPath(window.location.pathname))void preloadTrade().catch(()=>{});
const endpoint='https://beursdyetpergapvpxco.supabase.co/functions/v1/wl-auth-central-v72';
const titles={terms:'Termos de uso',privacy:'Política de privacidade',aml:'Política de prevenção a fraudes e lavagem de dinheiro',execution:'Política de execução de ordens'};
export function readToken(hash){const t=new URLSearchParams(hash.slice(1)).get('token');return /^[a-f0-9]{64}$/.test(t||'')?t:null;}
function TenantRoutes({brand,domain}){
 const nav=useNavigate();const route=useLocation();const key='wl72-session:'+domain;
 const [account,setAccount]=useState(null),[loading,setLoading]=useState(true),[code,setCode]=useState(''),[verifyOpen,setVerifyOpen]=useState(false),[busy,setBusy]=useState(false),[message,setMessage]=useState('');
 const requesting=useRef(false);
 const [bootError,setBootError]=useState(''),[bootAttempt,setBootAttempt]=useState(0);
 const [recovery]=useState(()=>readToken(location.hash));
 useEffect(()=>{if(recovery)history.replaceState(history.state,'',location.pathname+location.search);},[recovery]);
 const api=useCallback(async(action,fields={})=>{const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,domain,...fields}),cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(45000)});const j=await r.json().catch(()=>null);if(!r.ok||!j?.ok){const err=new Error(j?.error||'Serviço indisponível');err.status=r.status;throw err;}return j;},[domain]);
 const readSession=useCallback(()=>{try{return sessionStorage.getItem(key)||localStorage.getItem(key)||'';}catch{return ''; }},[key]);
 const saveSession=useCallback((s,remember=false)=>{try{sessionStorage.removeItem(key);localStorage.removeItem(key);if(s)(remember?localStorage:sessionStorage).setItem(key,s);}catch{}},[key]);
 const restoreAccount=useCallback(async()=>{const r=await api('me',{session:readSession(),include_trade:true});if(r.result?.domain!==domain||!r.result?.id||!r.result?.tenant_id)throw Error('Resposta da sessão inválida');return r.result;},[api,domain,readSession]);
 useEffect(()=>{let active=true;const token=readSession();if(!token){setLoading(false);return;}setLoading(true);setBootError('');restoreAccount().then(a=>{if(active)setAccount(a);}).catch(e=>{if(!active)return;if(e.status===401){saveSession('');setAccount(null);}else setBootError('Não foi possível restaurar a sessão. Tente novamente.');}).finally(()=>{if(active)setLoading(false);});return()=>{active=false;};},[restoreAccount,readSession,saveSession,bootAttempt]);
 const retrySession=()=>setBootAttempt(n=>n+1);
 const refreshAccount=useCallback(async()=>{const a=await restoreAccount();setAccount(current=>{if(!current||current.id!==a.id||current.tenant_id!==a.tenant_id)return current;return a;});return a;},[restoreAccount]);
 const auth={googleAvailable:false,signInWithGoogle:async()=>({error:new Error('Google indisponível no momento.')}),refreshProfile:async()=>{},signIn:async(email,password,{remember=false}={})=>{try{const r=await api('login',{email,password,include_trade:true});if(r.account?.domain!==domain||!r.session)throw Error('Sessão recusada');saveSession(r.session,remember);setAccount(r.account);return {error:null};}catch(error){return {error};}},signUp:async(email,password,options)=>{if(requesting.current)return {error:new Error('Cadastro em andamento.')};if(!options.adult||!options.terms)return {error:new Error('Aceite os termos para continuar.')};if(!Number.isSafeInteger(brand.content?.revision))return {error:new Error('Não foi possível carregar os termos. Atualize a página.')};if(password.length<12||new TextEncoder().encode(password).length>72)return {error:new Error('Use no mínimo 12 caracteres e no máximo 72 bytes.')};requesting.current=true;try{await api('signup_direct',{email,password,country:options.profile.country_code,currency:options.profile.currency,adult:true,terms:true,terms_revision:brand.content.revision});return {error:null};}catch(error){return {error};}finally{requesting.current=false;}},requestPasswordReset:async(email)=>{try{await api('reset',{email});return {error:null};}catch(error){return {error};}},updatePassword:async(password)=>{try{if(!recovery)throw Error('Link inválido.');await api('confirm',{kind:location.pathname==='/confirm-account'?'register':'reset',token:recovery,password});saveSession('');setAccount(null);return {error:null};}catch(error){return {error};}}};
 // V15.3: a falha de envio retorna ao ProfileModal, que já exibe o estado Erro.
 // O diálogo de código só é aberto depois de uma resposta positiva do serviço do tenant.
 async function requestVerify(){
  if(busy)throw Error('Confirmação em andamento.');
  const session=readSession();
  if(!session)throw Error('Sessão indisponível.');
  setBusy(true);setMessage('');setVerifyOpen(false);setCode('');
  try{
   const r=await api('verify_email_request',{session});
   if(readSession()!==session)throw Error('Sessão alterada.');
   if(r.verified===true){setAccount(a=>a?({...a,email_verified:true}):a);}
   else{setVerifyOpen(true);}
  }finally{setBusy(false);}
 }
 async function confirmVerify(e){
  e.preventDefault();if(busy)return;
  const session=readSession();
  if(!session){setMessage('Sessão indisponível.');return;}
  setBusy(true);setMessage('');
  try{
   const r=await api('verify_email_confirm',{session,code:code.replace(/\s/g,'').toLowerCase()});
   if(readSession()!==session)return;
   setAccount(a=>a?({...a,email_verified:true,customer:r.customer||a.customer}):a);
   setVerifyOpen(false);setCode('');
  }catch(error){
   if(readSession()===session){console.warn('[WhiteLabel] verify_email_confirm:',error?.message||error);setMessage('Não foi possível confirmar o código. Confira o código e tente novamente.');}
  }finally{setBusy(false);}
 }
 async function logout(){try{await api('logout',{session:readSession()});}catch{}finally{saveSession('');setAccount(null);setVerifyOpen(false);setMessage('');setCode('');nav('/login',{replace:true});}}
 const ready=useCallback(async()=>Boolean(recovery),[recovery]);
 const setLocale=async(v)=>{storeLocale(v);await i18n.changeLanguage(v);};
 const page=(Component,extra={})=><div className="wl75-auth" style={tenantTheme(brand)}><Component auth={auth} brand={brand} {...extra}/></div>;
 function Document({kind}){const content=brand.content?.[kind];return <main className="wl77-document"><TenantMark brand={brand}/><h1>{titles[kind]}</h1>{content?<p style={{whiteSpace:'pre-wrap'}}>{content}</p>:<p>{kind==='terms'?'O cadastro permite acesso a uma conta individual neste domínio. Você deve ser maior de 18 anos, informar dados verdadeiros e proteger suas credenciais. A criação de conta não habilita depósitos, saques ou negociação. Consulte os termos comerciais próprios antes de utilizar serviços financeiros.':'Documento ainda não publicado pela corretora.'}</p>}<Link to="/">Início</Link></main>;}
 return <><Routes><Route path="/" element={<LandingPage whiteLabel={brand} domain={domain}/>}/><Route path="/register" element={page(Register,{setLocale})}/><Route path="/login" element={page(Login)}/><Route path="/forgot-password" element={page(Forgot)}/><Route path="/reset-password" element={page(Reset,{recoveryReady:ready})}/><Route path="/confirm-account" element={page(Reset,{recoveryReady:ready})}/>{Object.keys(titles).map(kind=><Route key={kind} path={'/'+kind} element={<Document kind={kind}/>}/>)}<Route path="/account" element={<Navigate to="/trade" replace/>}/><Route path="/:tradePage" element={["/trade","/deposit","/withdraw","/history","/wallet","/support","/profile"].includes(route.pathname)?(loading?<TenantLoading brand={brand}/>:bootError?<TenantLoading brand={brand} error={bootError} retry={retrySession}/>:account?<Suspense fallback={<TenantLoading brand={brand}/>}><TenantTrade key={account.id} brand={brand} domain={domain} account={account} api={api} readSession={readSession} logout={logout} requestVerify={requestVerify} refreshAccount={refreshAccount}/></Suspense>:<Navigate to="/login" replace/>):<main className="wl77-document"><h1>Área indisponível</h1><Link to="/">Início</Link></main>}/><Route path="*" element={<main className="wl77-document"><h1>Área indisponível</h1><Link to="/">Início</Link></main>}/></Routes>{verifyOpen&&account&&(
  <div className={profileStyles.identityOverlay} style={{zIndex:2147483646}}>
   <section className={profileStyles.identityModal} role="dialog" aria-modal="true" aria-labelledby="wl81-verify-title">
    <div className={profileStyles.identityHeader}>
     <div id="wl81-verify-title" className={profileStyles.identityTitle}>{i18n.t('profile:verification.steps.email_title')}</div>
     <button type="button" className={profileStyles.identityClose} disabled={busy} aria-label={i18n.t('profile:identity.close')} onClick={()=>{setVerifyOpen(false);setMessage('');setCode('');}}>✕</button>
    </div>
    <form className={profileStyles.identityBody} onSubmit={confirmVerify} aria-busy={busy}>
     <p className={profileStyles.identityText}>Digite o código enviado para {account.email}.</p>
     <div className={profileStyles.field} style={{marginTop:12}}>
      <label className={profileStyles.label} htmlFor="wl81-code">Código de confirmação</label>
      <input className={profileStyles.input} id="wl81-code" autoComplete="one-time-code" required value={code} maxLength={20} disabled={busy} onChange={e=>setCode(e.target.value)}/>
     </div>
     {message&&<p className={profileStyles.identityTextMuted} role="alert">{message}</p>}
     <button type="submit" className={profileStyles.identityBtnStart} disabled={busy}>{busy?i18n.t('profile:actions.sending'):'Confirmar'}</button>
    </form>
   </section>
  </div>
 )}</>;
}
export default function WhiteLabelAuthV74(props){return <BrowserRouter><div className="wl77-scroll"><TenantRoutes {...props}/></div></BrowserRouter>;}
