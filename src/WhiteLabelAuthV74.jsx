import React,{useState,useEffect,useRef} from 'react';
import {TenantMark,tenantTheme} from './TenantBrandV75.jsx';
import LandingPage from './pages/LandingPage.jsx';
import {BrowserRouter} from 'react-router-dom';
import './i18n/i18n.js';
import useTradingViewport from './hooks/useTradingViewport.js';
import './tenantV75.css';
import loginStyles from './pages/LoginPage.module.css';
import registerStyles from './pages/RegisterPage.module.css';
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


function cn(...classes){return classes.filter(Boolean).join(" ");}
function ChevronDownIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 9l6 6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CustomSelect({
  label,
  value,
  onChange,
  options,
  placeholder = "Selecionar",
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const listRef = useRef(null);

  const selectedOption = options.find((item) => item.code === value);

  useEffect(() => {
    function handleClickOutside(event) {
      if (!rootRef.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (!rootRef.current?.contains(document.activeElement)) return;

      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside, { passive: true });
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (open && listRef.current) {
      const selectedEl = listRef.current.querySelector('[data-selected="true"]');
      selectedEl?.scrollIntoView({ block: "nearest" });
    }
  }, [open]);

  const handleToggle = () => setOpen((prev) => !prev);

  const handleSelect = (nextValue) => {
    onChange(nextValue);
    setOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <div className={registerStyles.field}>
      <label>{label}</label>

      <div
        className={cn(registerStyles.customSelect, open && registerStyles.customSelectOpen)}
        ref={rootRef}
      >
        <button
          ref={buttonRef}
          type="button"
          className={registerStyles.customSelectTrigger}
          onClick={handleToggle}
          aria-haspopup="listbox"
          aria-expanded={open}
        >
          <span className={registerStyles.customSelectValue}>
            {selectedOption?.name || placeholder}
          </span>

          <span className={registerStyles.customSelectChevron} aria-hidden="true">
            <ChevronDownIcon />
          </span>
        </button>

        {open && (
          <div className={registerStyles.customSelectDropdown}>
            <ul
              ref={listRef}
              className={registerStyles.customSelectList}
              role="listbox"
              aria-label={label}
            >
              {options.map((item) => {
                const isSelected = item.code === value;

                return (
                  <li key={item.code} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      className={cn(
                        registerStyles.customSelectOption,
                        isSelected && registerStyles.customSelectOptionActive
                      )}
                      data-selected={isSelected ? "true" : "false"}
                      onClick={() => handleSelect(item.code)}
                    >
                      {item.name}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}


const countries=[{ code: "BR", name: "Brasil" },
      { code: "US", name: "Estados Unidos" },
      { code: "CA", name: "Canadá" },
      { code: "MX", name: "México" },
      { code: "AR", name: "Argentina" },
      { code: "CL", name: "Chile" },
      { code: "CO", name: "Colômbia" },
      { code: "PE", name: "Peru" },
      { code: "PT", name: "Portugal" },
      { code: "ES", name: "Espanha" },
      { code: "FR", name: "França" },
      { code: "DE", name: "Alemanha" },
      { code: "IT", name: "Itália" },
      { code: "GB", name: "Reino Unido" },
      { code: "IE", name: "Irlanda" },
      { code: "AE", name: "Emirados Árabes Unidos" },
      { code: "IN", name: "Índia" },
      { code: "ID", name: "Indonésia" },
      { code: "PH", name: "Filipinas" },
      { code: "MY", name: "Malásia" },
      { code: "TH", name: "Tailândia" },
      { code: "VN", name: "Vietnã" },
      { code: "SG", name: "Singapura" },
      { code: "HK", name: "Hong Kong" },
      { code: "AU", name: "Austrália" },
      { code: "NZ", name: "Nova Zelândia" },
];
const currencies=[{code:"BRL",name:"BRL (R$)"},{code:"USD",name:"USD ($)"},{code:"EUR",name:"EUR (€)"}];
const endpoint='https://beursdyetpergapvpxco.supabase.co/functions/v1/wl-auth-central-v72';
const routes={'/':'home','/login':'login','/register':'register','/forgot-password':'reset','/confirm-account':'confirmRegister','/reset-password':'confirmReset','/account':'account'};
export default function WhiteLabelAuthV74({brand,domain}){
 const mobile=useTradingViewport().layoutMode==='mobile-portrait';
 const [page,setPage]=useState(routes[location.pathname]||'unavailable'),[show,setShow]=useState(false),[ready,setReady]=useState(null),[email,setEmail]=useState(''),[password,setPassword]=useState(''),[repeat,setRepeat]=useState(''),[message,setMessage]=useState(''),[busy,setBusy]=useState(false),[account,setAccount]=useState(null);
 const [country,setCountry]=useState('BR'),[currency,setCurrency]=useState('BRL'),[adult,setAdult]=useState(false),[code,setCode]=useState(''),[step,setStep]=useState(false),[signupEnabled,setSignupEnabled]=useState(false);
 const styles=page==='register'?registerStyles:loginStyles;
 const [challenge,setChallenge]=useState(()=>{const t=new URLSearchParams(location.hash.slice(1)).get('token');if(t)history.replaceState(null,'',location.pathname+location.search);return /^[a-f0-9]{64}$/.test(t||'')?t:null;});
 const key='wl72-session:'+domain;
 function readSession(){try{return sessionStorage.getItem(key)||'';}catch{return '';}}
 function setSession(v){try{if(v)sessionStorage.setItem(key,v);else sessionStorage.removeItem(key);}catch{}}
 async function api(action,fields={}){const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,domain,...fields}),cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(45000)});const j=await r.json().catch(()=>null);if(!r.ok||!j?.ok)throw Error(j?.error||'Serviço indisponível');return j;}
 function navigate(path){history.pushState(null,'',path);setPage(routes[path]||'unavailable');window.scrollTo(0,0);setMessage('');setPassword('');setRepeat('');setShow(false);setStep(false);setCode('');setAdult(false);}
 useEffect(()=>{const fn=()=>{setPage(routes[location.pathname]||'unavailable');setPassword('');setRepeat('');setMessage('');setStep(false);setCode('');setAdult(false);};window.addEventListener('popstate',fn);return()=>window.removeEventListener('popstate',fn);},[]);
 useEffect(()=>{let active=true;api('status').then(r=>{if(active){setReady(r.mail_ready);setSignupEnabled(r.signup_enabled===true);}}).catch(()=>{if(active)setReady('error');});const session=readSession();if(session)api('me',{session}).then(r=>{if(active&&r.result?.domain===domain)setAccount(r.result);else if(active)setSession('');}).catch(()=>{if(active)setSession('');});return()=>{active=false;};},[domain]);
 async function submit(e){e.preventDefault();setBusy(true);setMessage('');try{
  if(page==='login'){const r=await api('login',{email,password});if(r.account?.domain!==domain||!r.session)throw Error('Sessão recusada');setSession(r.session);setAccount(r.account);navigate('/account');}
  else if(page==='register'){
   if(!adult)throw Error('Confirme que você tem pelo menos 18 anos.');
   if(password!==repeat||password.length<12||new TextEncoder().encode(password).length>72)throw Error('As senhas devem ser iguais, com 12 caracteres ou mais e até 72 bytes.');
   if(!step){const r=await api('signup_start',{email,country,currency,adult});setStep(true);setMessage(r.message);}
   else {await api('signup_complete',{email,code:code.replace(/\s/g,'').toLowerCase(),password,adult});navigate('/login');setMessage('Conta criada. Entre com o e-mail e a senha cadastrados.');}
  }else if(page==='reset'){const r=await api(page,{email});setMessage(r.message);}
  else if(page==='confirmRegister'||page==='confirmReset'){if(new TextEncoder().encode(password).length>72)throw Error('A senha deve ter até 72 bytes.');if(password!==repeat)throw Error('As senhas precisam ser iguais.');if(!challenge)throw Error('Link de confirmação ausente.');await api('confirm',{kind:page==='confirmRegister'?'register':'reset',token:challenge,password});setSession('');setAccount(null);setChallenge(null);navigate('/login');setMessage('Senha definida. Entre na sua conta.');}
 }catch(e){setMessage(e.message);}finally{setBusy(false);if(page!=='register'){setPassword('');setRepeat('');}}}
 async function logout(){setBusy(true);try{await api('logout',{session:readSession()});}catch{}finally{setSession('');setAccount(null);navigate('/login');setBusy(false);}}
 const Nav=({to,children,className=''})=><a href={to} className={className} onClick={e=>{if(e.button===0&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){e.preventDefault();navigate(to);}}}>{children}</a>;
 const titles={login:'Entre na sua conta',register:'Crie sua conta',reset:'Recuperar senha',confirmRegister:'Defina sua senha',confirmReset:'Defina sua nova senha',account:'Minha conta',unavailable:'Área indisponível'};
 const confirm=['confirmRegister','confirmReset'].includes(page), needPassword=page==='login'||page==='register'||confirm, needsMail=page==='register'||page==='reset';
 if(page==='home')return <BrowserRouter><LandingPage whiteLabel={brand} domain={domain}/></BrowserRouter>;
 return <div className="wl74 wl75-auth" style={tenantTheme(brand)}><div className={layout.page}><div className={layout.bg}/><div className={`${layout.shell} ${mobile?layout.shellMobilePortrait:""}`}><div className={`${layout.card} ${page==='login'?layout.cardCompact:""} ${mobile?layout.cardMobilePortrait:""}`}>
 <div className={layout.content}><div className={styles.authStage}><div className={styles.authBackdrop} aria-hidden="true"/><div className={`${styles.authContent} ${mobile?styles.authContentMobilePortrait:""}`}><div className={styles.header}><Nav to="/"><TenantMark brand={brand} className={styles.authBrandLogo}/></Nav><h1 style={{marginTop:18}}>{titles[page]}</h1><p className={page==='register'?styles.subtitle:styles.affiliateSubtitle}>{brand.name}</p></div>
 {page==='account'?(account?<div className={styles.form}><p>E-mail: {account.email}</p><p>Identidade: <span style={{overflowWrap:'anywhere'}}>{account.id}</span></p><p>Corretora: {account.domain}</p><p>País: {account.country_code||'Não informado'} · Moeda: {account.currency||'Não informada'}</p><p className="wl74-notice">Carteira e negociação ainda indisponíveis.</p><button type="button" className={styles.primary} disabled={busy} onClick={logout}>Sair</button></div>:<Nav to="/login" className={styles.bottomLink}>Entrar na conta</Nav>):page==='unavailable'?<><p>Esta rota ainda não está habilitada nesta corretora.</p><Nav to="/" className={styles.bottomLink}>Voltar ao início</Nav></>:<form className={styles.form} onSubmit={submit}>
 {page==='register'&&<><div className={styles.grid2}>{step?<><div className={styles.field}><label>País</label><input value={country} readOnly/></div><div className={styles.field}><label>Moeda</label><input value={currency} readOnly/></div></>:<><CustomSelect label="País" value={country} onChange={setCountry} options={countries}/><CustomSelect label="Moeda" value={currency} onChange={setCurrency} options={currencies}/></>}</div>{step&&<p className="wl74-muted">Digite o código recebido por e-mail. O código expira em 20 minutos.</p>}</>}

 {!confirm&&<div className={styles.field}><label htmlFor="wl-email">E-mail</label><input id="wl-email" type="email" required maxLength={254} autoComplete="email" readOnly={page==='register'&&step} value={email} onChange={e=>setEmail(e.target.value)} placeholder="seuemail@exemplo.com"/></div>}
 {needPassword&&<div className={styles.field}><label htmlFor="wl-password">{confirm?'Nova senha':'Senha'}</label><div className={styles.passwordWrap}><input id="wl-password" type={show?'text':'password'} required minLength={confirm||page==='register'?12:undefined} maxLength={72} autoComplete={confirm||page==='register'?'new-password':'current-password'} value={password} onChange={e=>setPassword(e.target.value)} /><button type="button" className={styles.eyeBtn} aria-label={show?'Ocultar senha':'Mostrar senha'} onClick={()=>setShow(v=>!v)}><EyeIcon open={show}/></button></div></div>}
 {(confirm||page==='register')&&<div className={styles.field}><label htmlFor="wl-repeat">Confirmar senha</label><input id="wl-repeat" type="password" required minLength={12} maxLength={72} autoComplete="new-password" value={repeat} onChange={e=>setRepeat(e.target.value)}/><p className="wl74-muted">Mínimo de 12 caracteres, máximo de 72 bytes.</p></div>}
 {page==='register'&&<><div className={styles.checks}><label className={styles.check}><input type="checkbox" required checked={adult} disabled={step} onChange={e=>setAdult(e.target.checked)}/><span>Declaro que tenho 18 anos ou mais.</span></label></div>{step&&<div className={styles.field}><label htmlFor="wl-code">Código de confirmação</label><input id="wl-code" required autoComplete="one-time-code" maxLength={20} value={code} onChange={e=>setCode(e.target.value)} placeholder="16 caracteres"/></div>}<p className="wl74-muted">O cadastro cria sua conta individual. A carteira e os serviços de negociação ainda não estão disponíveis.</p></>}
 {page==='login'&&<div className={styles.row}><span className="wl74-muted">Acesso à sua conta</span><Nav to="/forgot-password" className={styles.linkBtn}>Esqueci minha senha</Nav></div>}
 {needsMail&&ready!==true&&<p role="status" className="wl74-notice">{ready===null?'Verificando remetente…':ready==='error'?'Não foi possível consultar o serviço de e-mail. Atualize a página.':'Remetente profissional ainda não autorizado. O administrador deve aprovar a revisão atual.'}</p>}
 {confirm&&!challenge&&<p role="alert" className="wl74-notice">Link ausente ou inválido. Solicite outro.</p>}
 {page==='register'&&ready===true&&!signupEnabled&&<p className="wl74-notice">Cadastro temporariamente indisponível.</p>}
 <button type="submit" className={styles.primary} disabled={busy||(needsMail&&ready!==true)||(confirm&&!challenge)||(page==='register'&&!signupEnabled)}>{busy?'Processando…':page==='login'?'Entrar':confirm?'Salvar senha':page==='register'?(step?'Confirmar cadastro':'Criar conta'):'Enviar link'}</button>
 {page==='register'&&step&&<button type="button" className={styles.linkBtn} disabled={busy} onClick={()=>{setStep(false);setCode('');setMessage('Aguarde 90 segundos antes de solicitar outro código.');}}>Alterar dados ou solicitar novo código</button>}
 <div className={styles.bottom}>{page==='login'?<>Não possui conta? <Nav to="/register" className={styles.bottomLink}>Cadastre-se</Nav></>:<Nav to="/login" className={styles.bottomLink}>Voltar ao login</Nav>}</div>
 </form>}
 {message&&<p role="status" className="wl74-notice">{message}</p>}<div className={styles.bottom}><Nav to="/" className={styles.bottomLink}>Voltar ao início</Nav></div></div></div></div><div className={layout.footerNote}>🔒 Conexão HTTPS · {domain}</div></div></div></div></div>;
}
