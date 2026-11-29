import React,{useState,useEffect} from 'react';
import {TenantMark,tenantTheme} from './TenantBrandV75.jsx';
import LandingPage from './pages/LandingPage.jsx';
import {BrowserRouter} from 'react-router-dom';
import './i18n/i18n.js';
import useTradingViewport from './hooks/useTradingViewport.js';
import './tenantV75.css';
import styles from './pages/LoginPage.module.css';
import layout from './layouts/AuthLayout.module.css';
import './whiteLabelV74.css';
function EyeIcon({ open = false }) {
  if (open) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }

  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M4 4l16 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}


const endpoint='https://beursdyetpergapvpxco.supabase.co/functions/v1/wl-auth-central-v72';
const routes={'/':'home','/login':'login','/register':'register','/forgot-password':'reset','/confirm-account':'confirmRegister','/reset-password':'confirmReset','/account':'account'};
export default function WhiteLabelAuthV74({brand,domain}){
 const mobile=useTradingViewport().layoutMode==='mobile-portrait';
 const [page,setPage]=useState(routes[location.pathname]||'unavailable'),[show,setShow]=useState(false),[ready,setReady]=useState(null),[email,setEmail]=useState(''),[password,setPassword]=useState(''),[repeat,setRepeat]=useState(''),[message,setMessage]=useState(''),[busy,setBusy]=useState(false),[account,setAccount]=useState(null);
 const [challenge,setChallenge]=useState(()=>{const t=new URLSearchParams(location.hash.slice(1)).get('token');if(t)history.replaceState(null,'',location.pathname+location.search);return /^[a-f0-9]{64}$/.test(t||'')?t:null;});
 const key='wl72-session:'+domain;
 function readSession(){try{return sessionStorage.getItem(key)||'';}catch{return '';}}
 function setSession(v){try{if(v)sessionStorage.setItem(key,v);else sessionStorage.removeItem(key);}catch{}}
 async function api(action,fields={}){const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,domain,...fields}),cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(45000)});const j=await r.json().catch(()=>null);if(!r.ok||!j?.ok)throw Error(j?.error||'Serviço indisponível');return j;}
 function navigate(path){history.pushState(null,'',path);setPage(routes[path]||'unavailable');window.scrollTo(0,0);setMessage('');setPassword('');setRepeat('');setShow(false);}
 useEffect(()=>{const fn=()=>{setPage(routes[location.pathname]||'unavailable');setPassword('');setRepeat('');setMessage('');};window.addEventListener('popstate',fn);return()=>window.removeEventListener('popstate',fn);},[]);
 useEffect(()=>{let active=true;api('status').then(r=>{if(active)setReady(r.mail_ready);}).catch(()=>{if(active)setReady('error');});const session=readSession();if(session)api('me',{session}).then(r=>{if(active&&r.result?.domain===domain)setAccount(r.result);else if(active)setSession('');}).catch(()=>{if(active)setSession('');});return()=>{active=false;};},[domain]);
 async function submit(e){e.preventDefault();setBusy(true);setMessage('');try{
  if(page==='login'){const r=await api('login',{email,password});if(r.account?.domain!==domain||!r.session)throw Error('Sessão recusada');setSession(r.session);setAccount(r.account);navigate('/account');}
  else if(page==='register'||page==='reset'){const r=await api(page,{email});setMessage(r.message);}
  else if(page==='confirmRegister'||page==='confirmReset'){if(new TextEncoder().encode(password).length>72)throw Error('A senha deve ter até 72 bytes.');if(password!==repeat)throw Error('As senhas precisam ser iguais.');if(!challenge)throw Error('Link de confirmação ausente.');await api('confirm',{kind:page==='confirmRegister'?'register':'reset',token:challenge,password});setSession('');setAccount(null);setChallenge(null);navigate('/login');setMessage('Senha definida. Entre na sua conta.');}
 }catch(e){setMessage(e.message);}finally{setBusy(false);setPassword('');setRepeat('');}}
 async function logout(){setBusy(true);try{await api('logout',{session:readSession()});}catch{}finally{setSession('');setAccount(null);navigate('/login');setBusy(false);}}
 const Nav=({to,children,className=''})=><a href={to} className={className} onClick={e=>{if(e.button===0&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){e.preventDefault();navigate(to);}}}>{children}</a>;
 const titles={login:'Entre na sua conta',register:'Crie sua conta',reset:'Recuperar senha',confirmRegister:'Defina sua senha',confirmReset:'Defina sua nova senha',account:'Minha conta',unavailable:'Área indisponível'};
 const confirm=['confirmRegister','confirmReset'].includes(page), needPassword=page==='login'||confirm, needsMail=page==='register'||page==='reset';
 if(page==='home')return <BrowserRouter><LandingPage whiteLabel={brand} domain={domain}/></BrowserRouter>;
 return <div className="wl74 wl75-auth" style={tenantTheme(brand)}><div className={layout.page}><div className={layout.bg}/><div className={`${layout.shell} ${mobile?layout.shellMobilePortrait:""}`}><div className={`${layout.card} ${page==='login'?layout.cardCompact:""} ${mobile?layout.cardMobilePortrait:""}`}>
 <div className={layout.content}><div className={styles.authStage}><div className={styles.authBackdrop} aria-hidden="true"/><div className={`${styles.authContent} ${mobile?styles.authContentMobilePortrait:""}`}><div className={styles.header}><Nav to="/"><TenantMark brand={brand} className={styles.authBrandLogo}/></Nav><h1 style={{marginTop:18}}>{titles[page]}</h1><p className={styles.affiliateSubtitle}>{brand.name} · Ambiente de homologação</p></div>
 {page==='account'?(account?<div className={styles.form}><p>E-mail: {account.email}</p><p>Identidade: <span style={{overflowWrap:'anywhere'}}>{account.id}</span></p><p>Corretora: {account.domain}</p><p className="wl74-notice">Conta de teste sem carteira ou negociação.</p><button type="button" className={styles.primary} disabled={busy} onClick={logout}>Sair</button></div>:<Nav to="/login" className={styles.bottomLink}>Entrar na conta</Nav>):page==='unavailable'?<><p>Esta rota ainda não está habilitada nesta corretora.</p><Nav to="/" className={styles.bottomLink}>Voltar ao início</Nav></>:<form className={styles.form} onSubmit={submit}>
 {page==='register'&&<p className="wl74-muted">Informe seu e-mail autorizado. Você receberá um link para definir a senha.</p>}
 {!confirm&&<div className={styles.field}><label htmlFor="wl-email">E-mail</label><input id="wl-email" type="email" required maxLength={254} autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="seuemail@exemplo.com"/></div>}
 {needPassword&&<div className={styles.field}><label htmlFor="wl-password">{confirm?'Nova senha':'Senha'}</label><div className={styles.passwordWrap}><input id="wl-password" type={show?'text':'password'} required minLength={confirm?12:undefined} maxLength={72} autoComplete={confirm?'new-password':'current-password'} value={password} onChange={e=>setPassword(e.target.value)} /><button type="button" className={styles.eyeBtn} aria-label={show?'Ocultar senha':'Mostrar senha'} onClick={()=>setShow(v=>!v)}><EyeIcon open={show}/></button></div></div>}
 {confirm&&<div className={styles.field}><label htmlFor="wl-repeat">Confirmar senha</label><input id="wl-repeat" type="password" required minLength={12} maxLength={72} autoComplete="new-password" value={repeat} onChange={e=>setRepeat(e.target.value)}/><p className="wl74-muted">Mínimo de 12 caracteres, máximo de 72 bytes.</p></div>}
 {page==='login'&&<div className={styles.row}><span className="wl74-muted">Sessão de teste</span><Nav to="/forgot-password" className={styles.linkBtn}>Esqueci minha senha</Nav></div>}
 {needsMail&&ready!==true&&<p role="status" className="wl74-notice">{ready===null?'Verificando remetente…':ready==='error'?'Não foi possível consultar o serviço de e-mail. Atualize a página.':'Remetente profissional ainda não autorizado. O administrador deve aprovar a revisão atual.'}</p>}
 {confirm&&!challenge&&<p role="alert" className="wl74-notice">Link ausente ou inválido. Solicite outro.</p>}
 <button type="submit" className={styles.primary} disabled={busy||(needsMail&&ready!==true)||(confirm&&!challenge)}>{busy?'Processando…':page==='login'?'Entrar':confirm?'Salvar senha':'Enviar link'}</button>
 <div className={styles.bottom}>{page==='login'?<>Não possui conta? <Nav to="/register" className={styles.bottomLink}>Cadastre-se</Nav></>:<Nav to="/login" className={styles.bottomLink}>Voltar ao login</Nav>}</div>
 </form>}
 {message&&<p role="status" className="wl74-notice">{message}</p>}<div className={styles.bottom}><Nav to="/" className={styles.bottomLink}>Voltar ao início</Nav></div></div></div></div><div className={layout.footerNote}>🔒 Conexão HTTPS · {domain}</div></div></div></div></div>;
}
