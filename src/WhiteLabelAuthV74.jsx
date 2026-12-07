import React,{useState,useEffect,useRef,useCallback,lazy,Suspense} from 'react';
import {useTranslation} from 'react-i18next';
import {localizeUiMessage} from './i18n/uiMessageV165.js';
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
import VerifyEmailPage from './pages/VerifyEmailPage.jsx';
import './tenantV75.css';
import './whiteLabelV74.css';
import './tenantV77.css';
import TenantLoading from './TenantLoadingV75.jsx';
import {protectedPath} from './tenantStartupV82.mjs';
import {GOOGLE_CALLBACK,GOOGLE_ENDPOINT,randomHex,challengeFor,saveFlow,consumeFlow,safeGoogleUrl,flowKey} from './tenantGoogleV94.mjs';
let tradeImport;
const preloadTrade=()=>tradeImport||(tradeImport=import('./TenantTradeV80.jsx').catch(e=>{tradeImport=null;throw e;}));
const TenantTrade=lazy(preloadTrade);
if(protectedPath(window.location.pathname))void preloadTrade().catch(()=>{});
const endpoint='https://beursdyetpergapvpxco.supabase.co/functions/v1/wl-auth-central-v72';
const titles={terms:'Termos de uso',privacy:'Política de privacidade',aml:'Política de prevenção a fraudes e lavagem de dinheiro',execution:'Política de execução de ordens'};
export function readToken(hash){const t=new URLSearchParams(hash.slice(1)).get('token');return /^[a-f0-9]{64}$/.test(t||'')?t:null;}
function TenantRoutes({brand,domain}){
 const {t}=useTranslation('uiV165');
 const nav=useNavigate();const route=useLocation();const key='wl72-session:'+domain;
 const [account,setAccount]=useState(null),[loading,setLoading]=useState(true);
 const verifyRequest=useRef(false);
 const [googleAvailable,setGoogleAvailable]=useState(false),[googleError,setGoogleError]=useState('');
 const callbackStarted=useRef(false),callbackOnMount=useRef(window.location.pathname===GOOGLE_CALLBACK);
 const requesting=useRef(false);
 const [bootError,setBootError]=useState(''),[bootAttempt,setBootAttempt]=useState(0);
 const [recovery]=useState(()=>location.pathname!=='/verify-email'?readToken(location.hash):null);
 const [verificationToken]=useState(()=>location.pathname==='/verify-email'?readToken(location.hash):null);
 useEffect(()=>{if(recovery||verificationToken)history.replaceState(history.state,'',location.pathname+location.search);},[recovery,verificationToken]);
 const api=useCallback(async(action,fields={})=>{const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,domain,...fields}),cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(45000)});const j=await r.json().catch(()=>null);if(!r.ok||!j?.ok){const err=new Error(j?.error||'Serviço indisponível');err.status=r.status;throw err;}return j;},[domain]);
 const googleApi=useCallback(async(action,fields={})=>{const r=await fetch(GOOGLE_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,domain,...fields}),cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(45000)});const j=await r.json().catch(()=>null);if(!r.ok||!j?.ok)throw Error(j?.error||'Google indisponível no momento.');return j;},[domain]);
 useEffect(()=>{if(!['/login','/register'].includes(route.pathname))return;let active=true;setGoogleAvailable(false);googleApi('google_status').then(r=>{if(active)setGoogleAvailable(r.google_available===true);}).catch(()=>{});return()=>{active=false;};},[route.pathname,googleApi]);
 const readSession=useCallback(()=>{try{return sessionStorage.getItem(key)||localStorage.getItem(key)||'';}catch{return ''; }},[key]);
 const saveSession=useCallback((s,remember=false)=>{try{sessionStorage.removeItem(key);localStorage.removeItem(key);if(s)(remember?localStorage:sessionStorage).setItem(key,s);}catch{}},[key]);
 const restoreAccount=useCallback(async()=>{const r=await api('me',{session:readSession(),include_trade:true});if(r.result?.domain!==domain||!r.result?.id||!r.result?.tenant_id)throw Error('Resposta da sessão inválida');return r.result;},[api,domain,readSession]);
 useEffect(()=>{if(callbackOnMount.current)return;let active=true;const token=readSession();if(!token){setLoading(false);return;}setLoading(true);setBootError('');restoreAccount().then(a=>{if(active)setAccount(a);}).catch(e=>{if(!active)return;if(e.status===401){saveSession('');setAccount(null);}else setBootError('Não foi possível restaurar a sessão. Tente novamente.');}).finally(()=>{if(active)setLoading(false);});return()=>{active=false;};},[restoreAccount,readSession,saveSession,bootAttempt]);
 const retrySession=()=>setBootAttempt(n=>n+1);
 const refreshAccount=useCallback(async()=>{const a=await restoreAccount();setAccount(current=>{if(!current||current.id!==a.id||current.tenant_id!==a.tenant_id)return current;return a;});return a;},[restoreAccount]);
 const signInWithGoogle=async(options={})=>{try{if(!googleAvailable)throw Error('Google indisponível no momento.');const purpose=options.purpose==='signup'?'signup':'login';if(purpose==='signup'&&(!options.adult||!options.terms||!Number.isSafeInteger(brand.content?.revision)))throw Error('Confirme a maioridade e aceite os termos.');const verifier=randomHex(),binding=randomHex(),challenge=await challengeFor(verifier);const r=await googleApi('google_start',{purpose,binding,challenge,...(purpose==='signup'?{adult:true,terms:true,country:options.country,currency:options.currency,terms_revision:brand.content.revision}:{})});const url=safeGoogleUrl(r.url,r.state,domain);saveFlow(sessionStorage,domain,{purpose,verifier,binding,state:r.state,remember:options.remember===true});window.location.assign(url);return {error:null};}catch(error){return {error};}};
 useEffect(()=>{if(route.pathname!==GOOGLE_CALLBACK||callbackStarted.current)return;callbackStarted.current=true;setLoading(true);(async()=>{try{const params=new URLSearchParams(window.location.search);window.history.replaceState(window.history.state,'',GOOGLE_CALLBACK);if(params.has('error')){sessionStorage.removeItem(flowKey(domain));throw Error('A autorização do Google foi cancelada ou recusada.');}const code=params.get('code'),state=params.get('state');if(!code)throw Error('Retorno Google inválido.');const flow=consumeFlow(sessionStorage,domain,state);const r=await googleApi('google_finish',{code,state,binding:flow.binding,verifier:flow.verifier});if(r.account?.domain!==domain||!r.account?.id||!r.account?.tenant_id||!/^[a-f0-9]{64}$/.test(r.session||''))throw Error('Sessão Google recusada.');const me=await api('me',{session:r.session,include_trade:true});if(me.result?.id!==r.account.id||me.result?.tenant_id!==r.account.tenant_id||me.result?.domain!==domain)throw Error('Sessão Google inválida.');saveSession(r.session,flow.remember);setAccount(me.result);callbackOnMount.current=false;nav('/traderoom',{replace:true});}catch(e){setGoogleError(e?.message||'Não foi possível entrar com o Google.');}finally{setLoading(false);}})();},[route.pathname,domain,api,googleApi,saveSession,nav]);
 const auth={googleAvailable,signInWithGoogle,refreshProfile:async()=>{},signIn:async(email,password,{remember=false}={})=>{try{const r=await api('login',{email,password,include_trade:true});if(r.account?.domain!==domain||!r.session)throw Error('Sessão recusada');saveSession(r.session,remember);setAccount(r.account);return {error:null};}catch(error){return {error};}},signUp:async(email,password,options)=>{if(requesting.current)return {error:new Error('Cadastro em andamento.')};if(!options.adult||!options.terms)return {error:new Error('Aceite os termos para continuar.')};if(!Number.isSafeInteger(brand.content?.revision))return {error:new Error('Não foi possível carregar os termos. Atualize a página.')};if(password.length<12||new TextEncoder().encode(password).length>72)return {error:new Error('Use no mínimo 12 caracteres e no máximo 72 bytes.')};requesting.current=true;try{await api('signup_direct',{email,password,country:options.profile.country_code,currency:options.profile.currency,adult:true,terms:true,terms_revision:brand.content.revision});return {error:null};}catch(error){return {error};}finally{requesting.current=false;}},requestPasswordReset:async(email)=>{try{await api('reset',{email});return {error:null};}catch(error){return {error};}},updatePassword:async(password)=>{try{if(!recovery)throw Error('Link inválido.');await api('confirm',{kind:location.pathname==='/confirm-account'?'register':'reset',token:recovery,password});saveSession('');setAccount(null);return {error:null};}catch(error){return {error};}}};
 // V15.5: confirma por link, mantendo o feedback compartilhado do ProfileModal.
 async function requestVerify(){
  if(verifyRequest.current)throw Error('Confirmação em andamento.');
  const session=readSession();if(!session)throw Error('Sessão indisponível.');
  verifyRequest.current=true;
  try{const r=await api('verify_email_link_request',{session});if(readSession()!==session)throw Error('Sessão alterada.');if(r.verified===true)setAccount(a=>a?({...a,email_verified:true}):a);return r;}
  finally{verifyRequest.current=false;}
 }
 const confirmTenantToken=useCallback(async token=>{
  const r=await api('verify_email_link_confirm',{token});
  if(r.verified!==true)throw Error('Confirmação recusada.');
  if(readSession())await refreshAccount().catch(()=>null);
  return {ok:true};
 },[api,readSession,refreshAccount]);
 useEffect(()=>{const refresh=()=>{if(document.visibilityState==='visible'&&readSession())void refreshAccount().catch(()=>null);};window.addEventListener('focus',refresh);document.addEventListener('visibilitychange',refresh);return()=>{window.removeEventListener('focus',refresh);document.removeEventListener('visibilitychange',refresh);};},[readSession,refreshAccount]);
 async function logout(){try{await api('logout',{session:readSession()});}catch{}finally{saveSession('');setAccount(null);nav('/login',{replace:true});}}
 const ready=useCallback(async()=>Boolean(recovery),[recovery]);
 const setLocale=async(v)=>{storeLocale(v);await i18n.changeLanguage(v);};
 const page=(Component,extra={})=><div className="wl75-auth" style={tenantTheme(brand)}><Component auth={auth} brand={brand} {...extra}/></div>;
 function Document({kind}){const content=brand.content?.[kind];return <main className="wl77-document"><TenantMark brand={brand}/><h1>{titles[kind]}</h1>{content?<p style={{whiteSpace:'pre-wrap'}}>{content}</p>:<p>{kind==='terms'?'O cadastro permite acesso a uma conta individual neste domínio. Você deve ser maior de 18 anos, informar dados verdadeiros e proteger suas credenciais. A criação de conta não habilita depósitos, saques ou negociação. Consulte os termos comerciais próprios antes de utilizar serviços financeiros.':'Documento ainda não publicado pela corretora.'}</p>}<Link to="/">Início</Link></main>;}
 return <><Routes><Route path="/" element={<LandingPage whiteLabel={brand} domain={domain}/>}/><Route path="/register" element={page(Register,{setLocale})}/><Route path="/login" element={page(Login)}/><Route path={GOOGLE_CALLBACK} element={googleError?<main className="wl77-document"><h1>{t("google_failed")}</h1><p role="alert">{localizeUiMessage(googleError,{safeFallback:true})}</p><Link to="/login">{t("go_login")}</Link> · <Link to="/register">{t("common:create_account")}</Link></main>:<TenantLoading brand={brand}/>}/><Route path="/forgot-password" element={page(Forgot)}/><Route path="/reset-password" element={page(Reset,{recoveryReady:ready})}/><Route path="/confirm-account" element={page(Reset,{recoveryReady:ready})}/>{Object.keys(titles).map(kind=><Route key={kind} path={'/'+kind} element={<Document kind={kind}/>}/>)}<Route path="/verify-email" element={<VerifyEmailPage tenantBrand={brand} tenantToken={verificationToken} confirmTenantToken={confirmTenantToken}/>}/><Route path="/account" element={<Navigate to={{pathname:"/traderoom",search:route.search,hash:route.hash}} replace/>}/><Route path="/trade" element={<Navigate to={{pathname:"/traderoom",search:route.search,hash:route.hash}} replace/>}/><Route path="/:tradePage" element={["/traderoom","/deposit","/withdraw","/history","/wallet","/support","/profile"].includes(route.pathname)?(loading?<TenantLoading brand={brand}/>:bootError?<TenantLoading brand={brand} error={bootError} retry={retrySession}/>:account?<Suspense fallback={<TenantLoading brand={brand}/>}><TenantTrade key={account.id} brand={brand} domain={domain} account={account} api={api} readSession={readSession} logout={logout} requestVerify={requestVerify} refreshAccount={refreshAccount}/></Suspense>:<Navigate to="/login" replace/>):<main className="wl77-document"><h1>Área indisponível</h1><Link to="/">Início</Link></main>}/><Route path="*" element={<main className="wl77-document"><h1>Área indisponível</h1><Link to="/">Início</Link></main>}/></Routes></>;
}
export default function WhiteLabelAuthV74(props){return <BrowserRouter><div className="wl77-scroll"><TenantRoutes {...props}/></div></BrowserRouter>;}
