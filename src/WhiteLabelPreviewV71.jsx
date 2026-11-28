import React,{useState,useEffect} from 'react';
import {pageFor,themeFor,initialsFor} from './whiteLabelV71.mjs';
import './whiteLabelV71.css';

const authPages={
  login:{title:'Entre na sua conta',description:'Acesse a área do cliente.',fields:['E-mail','Senha'],button:'Entrar'},
  register:{title:'Crie sua conta',description:'Configure seu acesso à plataforma.',fields:['Nome completo','E-mail','Senha','Confirmar senha'],button:'Criar conta'},
  forgot:{title:'Recuperar senha',description:'Solicite a recuperação pelo seu e-mail.',fields:['E-mail'],button:'Enviar link de recuperação'},
  reset:{title:'Definir nova senha',description:'Atualize sua credencial de acesso.',fields:['Nova senha','Confirmar senha'],button:'Salvar nova senha'}
};
export default function WhiteLabelPreviewV71({brand,domain,localPreview=false}) {
  const [page,setPage]=useState(()=>pageFor(window.location.pathname));
  useEffect(()=>{const handler=()=>setPage(pageFor(window.location.pathname));window.addEventListener('popstate',handler);return()=>window.removeEventListener('popstate',handler);},[]);
  const link=path=>localPreview?`${path}?wl-preview=${encodeURIComponent(domain)}`:path;
  const navigate=(event,path)=>{if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();window.history.pushState(null,'',link(path));setPage(pageFor(path));window.scrollTo(0,0);};
  const Nav=({to,children,className=''})=><a className={className} href={link(to)} onClick={e=>navigate(e,to)}>{children}</a>;
  if(!brand)return <main className="wl71 wl71-unavailable"><section><h1>Plataforma indisponível</h1><p>O domínio não está cadastrado ou não foi possível consultar sua configuração.</p><button type="button" onClick={()=>window.location.reload()}>Tentar novamente</button></section></main>;
  const auth=authPages[page];
  return <div className="wl71" style={themeFor(brand)}>
    <header className="wl71-header"><Nav to="/" className="wl71-brand"><span className="wl71-monogram" aria-hidden="true">{initialsFor(brand.name)}</span><span>{brand.name}<small>{domain}</small></span></Nav><nav aria-label="Navegação"><Nav to="/login">Entrar</Nav><Nav to="/register" className="wl71-primary">Criar conta</Nav></nav></header>
    <div className="wl71-notice" role="status"><span>AMBIENTE DE CONFIGURAÇÃO</span> Prévia visual · sem cadastro, login, depósitos ou negociação.</div>
    {page==='home'?<main className="wl71-home"><section className="wl71-hero"><div><span className="wl71-kicker">IDENTIDADE DA PLATAFORMA</span><h1>{brand.name}<span> Sua plataforma, sua identidade.</span></h1><p>Conheça a apresentação e as telas de acesso da sua corretora. Os serviços estão em configuração.</p><div className="wl71-actions"><Nav to="/register" className="wl71-primary">Ver cadastro</Nav><Nav to="/login" className="wl71-outline">Ver login</Nav></div></div><aside className="wl71-preview-card"><div className="wl71-preview-top"><span className="wl71-monogram">{initialsFor(brand.name)}</span><div><strong>{brand.name}</strong><small>Identidade visual</small></div></div><div className="wl71-swatches"><div><i style={{background:brand.primary}}/><small>Cor principal</small></div><div><i style={{background:brand.secondary}}/><small>Cor secundária</small></div></div><div className="wl71-preview-info"><span>Domínio</span><strong>{domain}</strong></div><div className="wl71-preview-info"><span>Situação</span><strong>Em configuração</strong></div></aside></section><section className="wl71-modules"><h2>Telas da plataforma</h2><div>{[['/login','Login','Acesso do cliente'],['/register','Cadastro','Criação de identidade'],['/forgot-password','Recuperação','Redefinição de senha']].map(([to,title,desc])=><Nav key={to} to={to} className="wl71-module"><strong>{title}</strong><span>{desc}</span><span aria-hidden="true">→</span></Nav>)}</div></section></main>:
    auth?<main className="wl71-auth"><section><span className="wl71-kicker">PRÉVIA · {brand.name}</span><h1>{auth.title}</h1><p>{auth.description}</p><div className="wl71-fields" aria-label="Campos ilustrativos, desativados">{auth.fields.map(field=><div key={field}><span>{field}</span><div className="wl71-field" aria-hidden="true">{field.toLowerCase().includes('senha')?'••••••••':'—'}</div></div>)}</div><button type="button" className="wl71-primary" disabled>{auth.button}</button>{['login','register'].includes(page)&&<button type="button" className="wl71-outline" disabled>Continuar com Google</button>}<p className="wl71-help">Esta tela não recebe dados pessoais. A autenticação será habilitada após a integração segura.</p><div className="wl71-authlinks"><Nav to="/login">Login</Nav><Nav to="/register">Cadastro</Nav><Nav to="/forgot-password">Esqueci minha senha</Nav><Nav to="/">Início</Nav></div></section></main>:
    <main className="wl71-auth"><section><h1>Área ainda indisponível</h1><p>Esta rota não está liberada neste domínio.</p><Nav to="/" className="wl71-primary">Voltar ao início</Nav></section></main>}
    <footer className="wl71-footer"><strong>{brand.name}</strong><span>{domain} · Prévia de configuração</span></footer>
  </div>;
}
