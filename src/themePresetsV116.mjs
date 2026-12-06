// Shared deterministic dark themes. Persist ONLY primary_color and secondary_color.
export const PRESETS=Object.freeze([
 ['Aurora','#43d9b8','#102e2b'],['Sapphire','#62adff','#142640'],['Amethyst','#b49aff','#282044'],['Crimson','#ff788d','#3a1928'],['Amber','#f4c06b','#35281b'],['Glacier','#69d7ff','#12313d'],['Orchid','#ef9bea','#35203c'],['Jade','#83da80','#183321'],['Copper','#f1a482','#38251f'],['Indigo','#9ba7ff','#23264b'],['Citrine','#e5d86a','#34321b'],['Ocean','#5ba9cf','#183040'],['Rose Quartz','#f4a9c6','#3b2536'],['Slate','#b6c9e5','#26303e'],['Lime','#b8e76c','#29351d'],['Violet','#c6a1ff','#30234a'],['Coral','#ff9d9a','#3d2529'],['Mint','#82edd0','#193b34'],['Steel','#8fb8d9','#263a4a'],['Royal Gold','#f6d493','#3d3020']
].map(([name,primary,secondary])=>Object.freeze({name,primary_color:primary,secondary_color:secondary})));
export const validHex=x=>typeof x==='string'&&/^#[0-9a-f]{6}$/i.test(x);
const rgb=h=>h.slice(1).match(/../g).map(x=>parseInt(x,16));
const hex=a=>'#'+a.map(x=>Math.round(Math.max(0,Math.min(255,x))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>hex(rgb(a).map((v,i)=>v*(1-t)+rgb(b)[i]*t));
const luminance=h=>rgb(h).map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
const contrast=(a,b)=>(Math.max(luminance(a),luminance(b))+.05)/(Math.min(luminance(a),luminance(b))+.05);
const readable=(a,b)=>{for(let i=0;i<=20;i++){const c=mix(a,'#ffffff',i/20);if(contrast(c,b)>=4.5)return c;}return '#ffffff';};
export function themeTokens(primary,secondary){
 const p=validHex(primary)?primary.toLowerCase():'#147d60', s=validHex(secondary)?secondary.toLowerCase():'#0e131b';
 const dark=luminance(s)>.065?mix('#080c12',s,.30):s; const bg=mix('#030509',dark,.24),surface=mix('#070a10',dark,.62),raised=mix('#10151d',dark,.78),input=mix('#080c12',dark,.45),border=mix(raised,'#ffffff',.19),accent=readable(p,raised),ink=contrast(p,'#000000')>=contrast(p,'#ffffff')?'#000000':'#ffffff';
 return {primary:p,secondary:s,bg,surface,raised,input,border,accent,ink,text:'#f3f6fb',muted:'#b9c5d3',rgb:rgb(p).join(',')};
}
export const themeKey=c=>[c?.primary_color,c?.secondary_color].map(x=>String(x||'').toLowerCase()).join(':');
export function recommendTheme(domain,used=[]){
 const taken=new Set(used.map(themeKey)); let hash=2166136261;for(const ch of String(domain).toLowerCase())hash=Math.imul(hash^ch.charCodeAt(0),16777619)>>>0;
 for(let i=0;i<PRESETS.length;i++){const p=PRESETS[(hash+i)%PRESETS.length];if(!taken.has(themeKey(p)))return p;}
 // Beyond 20 tenants: keep a familiar accent, vary the dark secondary color.
 const p=PRESETS[hash%PRESETS.length];for(let i=0;i<65536;i++){const n=(hash+i)>>>0;const c={...p,name:p.name+' · personalizado',secondary_color:hex([16+(n&31),18+((n>>>5)&31),24+((n>>>10)&63)])};if(!taken.has(themeKey(c)))return c;}
 throw Error('Não foi possível selecionar um tema distinto.');
}
