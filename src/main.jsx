import React from 'react';
import ReactDOM from 'react-dom/client';
import {allowLegacy, resolveDraft} from './domainGateV67.mjs';
import {previewDomain, applyPreviewMetadata} from './whiteLabelV71.mjs';

const host=window.location.hostname;
const env=import.meta.env;
const localPreview=previewDomain({hostname:host,search:window.location.search,dev:env.DEV});
if (!localPreview && allowLegacy(host,{dev:env.DEV,previewHost:env.VITE_LEGACY_PREVIEW_HOST})) {
  import('./mainLegacy.jsx').catch(error=>{
    console.error('Falha ao iniciar a plataforma',error);
    const root=document.getElementById('root');
    if(root && !root.hasChildNodes()) root.textContent='Não foi possível iniciar a plataforma. Atualize a página.';
  });
} else {
  const root=ReactDOM.createRoot(document.getElementById('root'));
  applyPreviewMetadata(document,null);
  root.render(<main style={{background:'#080c12',color:'#fff',minHeight:'100dvh',display:'grid',placeItems:'center',fontFamily:'system-ui'}}>Verificando domínio…</main>);
  // No legacy providers, authentication, websocket or payment code is loaded in this branch.
  Promise.all([
    import('./WhiteLabelPreviewV71.jsx'),
    resolveDraft(localPreview||host,{url:env.VITE_SUPABASE_URL?.replace(/\/$/,''),key:env.VITE_SUPABASE_ANON_KEY}).catch(()=>null)
  ]).then(([{default:Preview},brand])=>{
    applyPreviewMetadata(document,brand);
    if(brand && !localPreview && window.location.protocol==='https:'){
      return import('./WhiteLabelLandingV74.jsx').then(async ({loadAssets,applyBrandIcon})=>{const assets=await loadAssets(host,{url:env.VITE_SUPABASE_URL?.replace(/\/$/,''),key:env.VITE_SUPABASE_ANON_KEY}).catch(()=>({}));const full={...brand,assets};applyBrandIcon(document,full);const {default:Auth}=await import('./WhiteLabelAuthV74.jsx');root.render(<Auth brand={full} domain={host}/>);});
    }
    root.render(<Preview brand={brand} domain={localPreview||host} localPreview={Boolean(localPreview)}/>);
  }).catch(()=>root.render(<main style={{padding:32}}>Não foi possível carregar a prévia.</main>));
}
