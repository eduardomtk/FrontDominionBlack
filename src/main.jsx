import React from 'react';
import ReactDOM from 'react-dom/client';
import {allowLegacy, resolveDraft} from './domainGateV67.mjs';

// Nenhum provider legado, cliente Auth, websocket ou pagina de negociacao e carregado no rascunho.
// A protecao real de APIs continua sendo responsabilidade do servidor, nao deste gate.
const host = window.location.hostname;
const env = import.meta.env;
if (allowLegacy(host, {dev:env.DEV, previewHost:env.VITE_LEGACY_PREVIEW_HOST})) {
  import('./mainLegacy.jsx').catch(error => {
    console.error('Falha ao iniciar a plataforma', error);
    const root = document.getElementById('root');
    if (root && !root.hasChildNodes()) root.textContent = 'Não foi possível iniciar a plataforma. Atualize a página.';
  });
} else {
  const root = ReactDOM.createRoot(document.getElementById('root'));
  function Screen({brand,loading=false}) {
    const title=loading?'Verificando domínio':brand?.name || 'Plataforma indisponível';
    return <main style={{minHeight:'100dvh',display:'grid',placeItems:'center',background:'#0e1118',color:'#f2f4f7',fontFamily:'system-ui,sans-serif',padding:24,boxSizing:'border-box'}}>
      <section style={{width:'100%',maxWidth:460,textAlign:'center',border:'1px solid #29313d',borderRadius:20,padding:32,boxSizing:'border-box',background:'#151b25'}}>
        <div style={{height:4,width:60,margin:'0 auto 24px',background:brand?.primary||'#64748b',borderRadius:4}}/>
        <h1 style={{fontSize:28,overflowWrap:'anywhere',margin:'0 0 16px'}}>{title}</h1>
        <p style={{color:'#aab5c5',lineHeight:1.6}}>{loading?'Aguarde a verificação.':brand?'A plataforma está em configuração. Cadastro, login e negociação ainda não estão disponíveis.':'Este domínio não está autorizado ou a configuração não pôde ser consultada.'}</p>
      </section>
    </main>;
  }
  // Impede indexacao da tela de configuracao. O HTML estatico legado continua original.
  document.title='Plataforma em configuração';
  document.querySelector('meta[name="robots"]')?.setAttribute('content','noindex,nofollow');
  document.querySelector('link[rel="canonical"]')?.remove();
  root.render(<Screen loading/>);
  resolveDraft(host,{url:env.VITE_SUPABASE_URL?.replace(/\/$/,''),key:env.VITE_SUPABASE_ANON_KEY}).then(brand=>{
    if(brand) document.title=brand.name+' | Em configuração';
    root.render(<Screen brand={brand}/>);
  }).catch(()=>root.render(<Screen/>));
}
