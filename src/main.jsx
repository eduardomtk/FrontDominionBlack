import React from 'react';
import {earlyUi} from './i18n/uiMessageV165.js';
import ReactDOM from 'react-dom/client';
import {allowLegacy, resolveDraft} from './domainGateV67.mjs';
import {previewDomain, applyPreviewMetadata} from './whiteLabelV71.mjs';
// Canonical customer trading URL. Preserve OAuth query/hash and history state.
const initialPath=window.location.pathname;
if (/^\/(?:trade|traderoom)\/?$/i.test(initialPath)&&initialPath!=='/traderoom') {
  window.history.replaceState(window.history.state,'','/traderoom'+window.location.search+window.location.hash);
}
const host=window.location.hostname;
const env=import.meta.env;
const localPreview=previewDomain({hostname:host,search:window.location.search,dev:env.DEV});
if (!localPreview && allowLegacy(host,{dev:env.DEV,previewHost:env.VITE_LEGACY_PREVIEW_HOST})) {
  import('./mainLegacy.jsx').catch(error=>{
    console.error('Falha ao iniciar a plataforma',error);
    const root=document.getElementById('root');
    if(root && !root.hasChildNodes()) root.textContent=earlyUi('platform_unavailable');
  });
} else {
  const root=ReactDOM.createRoot(document.getElementById('root'));
  applyPreviewMetadata(document,null);
  const domain=localPreview||host;
  const options={url:env.VITE_SUPABASE_URL?.replace(/\/$/,''),key:env.VITE_SUPABASE_ANON_KEY};
  // A cache is presentation only. Never use it to authorize a domain or load any account.
  root.render(<div role="status" aria-label={earlyUi("loading_platform")} style={{position:'fixed',inset:0,background:'#000',display:'grid',placeItems:'center',color:'#fff'}}><span style={{width:28,height:28,border:'3px solid #303030',borderTopColor:'#fff',borderRadius:'50%',animation:'wl82-initial-spin .8s linear infinite'}}/><style>{'@keyframes wl82-initial-spin{to{transform:rotate(360deg)}}'}</style></div>);
  const live=!localPreview&&window.location.protocol==='https:';
  const authModule=live?import('./WhiteLabelAuthV74.jsx'):null;
  if(authModule)void authModule.catch(()=>{});
  Promise.all([import('./TenantLoadingV75.jsx'),import('./tenantBootV75.mjs'),import('./brandV74.mjs')]).then(async ([{default:Loading},boot,assetsApi])=>{
    let storage;try{storage=window.sessionStorage;}catch{}
    root.render(<Loading brand={boot.readBootBrand(storage,domain)}/>);
    const contact=live?fetch(`${options.url}/rest/v1/rpc/db_wl_public_contact_v75`,{method:'POST',headers:{apikey:options.key,...(options.key?.startsWith('eyJ')?{Authorization:`Bearer ${options.key}`} : {}),'Content-Type':'application/json'},body:JSON.stringify({p_domain:domain}),cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(2500)}).then(r=>r.ok?r.json():null).then(v=>v?.domain===domain?{email:boot.safeSupport(v.support_email,domain),ready:v.support_ready===true}:null).catch(()=>null):Promise.resolve(null);
    const [brand,assets,content]=await Promise.all([resolveDraft(domain,options).catch(()=>null),assetsApi.loadAssets(domain,options).catch(()=>({})),assetsApi.loadContent(domain,options).catch(()=>({}))]);
    if(!brand){boot.clearBootBrand(storage,domain);applyPreviewMetadata(document,null);root.render(<main style={{background:'#000',color:'#fff',minHeight:'100dvh',display:'grid',placeItems:'center'}}>{earlyUi("platform_unavailable")}</main>);return;}
    const full={...brand,assets,content};
    const {applyTenantTheme}=await import('./TenantBrandV75.jsx');applyTenantTheme(document,full);
    applyPreviewMetadata(document,full);assetsApi.applyBrandIcon(document,full);boot.rememberBootBrand(storage,domain,full);root.render(<Loading brand={full}/>);
    if(!localPreview&&window.location.protocol==='https:'){
      // Public contact lookup is optional; neither it nor cached data changes authorization.
      const [support,{default:Auth}]=await Promise.all([contact,authModule]);root.render(<Auth brand={{...full,support:full.support||support?.email||null,supportReady:full.support?full.supportReady===true:support?.ready===true}} domain={host}/>);
    }else{const {default:Preview}=await import('./WhiteLabelPreviewV71.jsx');root.render(<Preview brand={full} domain={domain} localPreview={Boolean(localPreview)}/>);}
  }).catch(()=>root.render(<main style={{background:'#000',color:'#fff',minHeight:'100dvh',display:'grid',placeItems:'center'}}>{earlyUi("platform_unavailable")}</main>));
}
