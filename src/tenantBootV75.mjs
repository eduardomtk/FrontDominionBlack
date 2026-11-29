import {normalizeHost} from './domainGateV67.mjs';
import {validImage} from './brandV74.mjs';
const safeColor=x=>typeof x==='string'&&/^#[0-9a-f]{6}$/i.test(x);
export function safeBootBrand(domain,raw){const host=normalizeHost(domain);if(!host||raw?.domain!==host||typeof raw.name!=='string'||!raw.name.trim()||raw.name.length>150||!safeColor(raw.primary)||!safeColor(raw.secondary))return null;return {name:raw.name,primary:raw.primary,secondary:raw.secondary,assets:validImage(raw.assets?.logo)?{logo:raw.assets.logo}:{}};}
export function readBootBrand(storage,domain){try{return safeBootBrand(domain,JSON.parse(storage.getItem('wl75-brand:'+domain)));}catch{return null;}}
export function rememberBootBrand(storage,domain,brand){try{const v=safeBootBrand(domain,{...brand,domain});if(v)storage.setItem('wl75-brand:'+domain,JSON.stringify({...v,domain}));}catch{}}
export function clearBootBrand(storage,domain){try{storage.removeItem('wl75-brand:'+domain);}catch{}}
export function safeSupport(value,host){return typeof value==='string'&&/^[a-z0-9._+\-]+@[a-z0-9.\-]+$/i.test(value)&&value.split('@')[1].toLowerCase()===normalizeHost(host)?value:null;}
