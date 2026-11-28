import { normalizeHost } from './domainGateV67.mjs';

// Local preview is explicit and only available through Vite dev on loopback.
export function previewDomain({hostname, search='', dev=false}) {
  if (!dev || !['localhost','127.0.0.1','[::1]'].includes(hostname)) return null;
  return normalizeHost(new URLSearchParams(search).get('wl-preview'));
}
export function pageFor(path) {
  const normalized=String(path||'/').replace(/\/+$/,'')||'/';
  return ({'/':'home','/login':'login','/register':'register','/forgot-password':'forgot','/reset-password':'reset'})[normalized] || 'unavailable';
}
export function safeColor(value, fallback='#64748b') {
  return typeof value==='string' && /^#[0-9a-f]{6}$/i.test(value) ? value : fallback;
}
export function textOn(hex) {
  const rgb=safeColor(hex).slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(c=>c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4);
  const l=0.2126*rgb[0]+0.7152*rgb[1]+0.0722*rgb[2];
  return l>0.179?'#000000':'#ffffff';
}
export function themeFor(brand) {
  const primary=safeColor(brand?.primary),secondary=safeColor(brand?.secondary,'#ffffff');
  return {'--wl-primary':primary,'--wl-secondary':secondary,'--wl-on-primary':textOn(primary),'--wl-on-secondary':textOn(secondary)};
}
export function initialsFor(name) {
  return Array.from(String(name||'').trim().split(/\s+/).slice(0,2).map(w=>Array.from(w)[0]||'').join('').toUpperCase()).slice(0,2).join('')||'W';
}
export function applyPreviewMetadata(doc, brand) {
  const title=brand?.name ? `${brand.name} | Plataforma em configuração` : 'Plataforma indisponível';
  doc.title=title;
  // All metadata in the browser is replaced before the draft UI is displayed.
  for(const el of doc.querySelectorAll('link[rel="canonical"], link[rel="icon"], link[rel="shortcut icon"], script[type="application/ld+json"], meta[property^="og:"], meta[name^="twitter:"], meta[name="author"], meta[name="application-name"], meta[name="description"], meta[name="robots"], meta[name="theme-color"]')) el.remove();
  const meta=(name,content)=>{const el=doc.createElement('meta');el.setAttribute('name',name);el.setAttribute('content',content);doc.head.append(el);};
  meta('robots','noindex,nofollow');meta('description','Prévia de configuração. Cadastro e negociação indisponíveis.');meta('theme-color','#080c12');
  if(brand?.name) meta('application-name',brand.name);
  // Canvas avoids embedding untrusted brand text in SVG markup.
  try {const canvas=doc.createElement('canvas');canvas.width=64;canvas.height=64;const ctx=canvas.getContext('2d');if(!ctx)return;
    const primary=safeColor(brand?.primary);ctx.fillStyle=primary;ctx.fillRect(0,0,64,64);ctx.fillStyle=textOn(primary);ctx.font='bold 28px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(initialsFor(brand?.name),32,33);
    const link=doc.createElement('link');link.rel='icon';link.type='image/png';link.href=canvas.toDataURL('image/png');doc.head.append(link);
  }catch{/* Branding must not prevent the preview from loading. */}
}
