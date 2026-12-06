import React from 'react';
import sharedSymbol from './assets/images/branding/shared-symbol-v117.png';
import {themeFor,initialsFor} from './whiteLabelV71.mjs';
import {validImage} from './brandV74.mjs';
import {themeTokens} from './themePresetsV116.mjs';
export function tenantTheme(brand){const t=themeFor(brand),c=themeTokens(brand?.primary,brand?.secondary),rgb=c.rgb;return {...t,'--wl-rgb':rgb,'--wl-bg-rgb':c.bg.slice(1).match(/../g).map(x=>parseInt(x,16)).join(','),'--wl-surface-rgb':c.surface.slice(1).match(/../g).map(x=>parseInt(x,16)).join(','),'--wl-raised-rgb':c.raised.slice(1).match(/../g).map(x=>parseInt(x,16)).join(','),'--wl-accent':c.accent,'--wl-bg':c.bg,'--wl-surface':c.surface,'--wl-raised':c.raised,'--wl-input':c.input,'--wl-border':c.border,'--wl-text':c.text,'--wl-muted':c.muted,'--wl-on-primary':c.ink,'--brand':c.accent,'--brand2':c.primary,'--brandSoft':`rgba(${rgb},.12)`,'--brandSofter':`rgba(${rgb},.06)`,'--brandGlow':`rgba(${rgb},.32)`,'--bg0':c.bg,'--bg1':c.surface,'--bg2':c.raised,'--text':c.text,'--muted':c.muted};}
export function applyTenantTheme(doc,brand){const root=doc.documentElement;root.dataset.wlTheme='v116';for(const [k,v] of Object.entries(tenantTheme(brand)))root.style.setProperty(k,v);}
export function TenantMark({brand,className=''}){return <span className={`wl74-brand ${className}`} aria-label={brand.name}>{validImage(brand.assets?.logo)?<img src={brand.assets.logo} alt={brand.name}/>:<><img src={sharedSymbol} alt="" aria-hidden="true"/><strong>{brand.name}</strong></>}</span>;}
export function TenantLink({to,children,...props}){return <a href={to} {...props}>{children}</a>;}
