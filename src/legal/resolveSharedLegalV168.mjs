// Shared legal texts are rendered only for verified operators and approved versions.
export function resolveSharedLegal(catalog,kind,locale,host,brandName){
 const kinds=["terms","privacy","aml","execution"];
 if(!kinds.includes(kind)||typeof host!=="string"||typeof brandName!=="string")return null;
 host=host.toLowerCase().replace(/\.$/,"");
 if(host==="www.dominionblack.com")host="dominionblack.com";
 if(!/^[a-z0-9](?:[a-z0-9.-]*[a-z0-9])$/.test(host)||!Object.hasOwn(catalog?.bindings||{},host))return null;
 const b=catalog.bindings[host];
 const fields=["brand","operator","registration","address","jurisdiction","support"];
 if(b?.status!=="verified"||typeof b.approvalRef!=="string"||!b.approvalRef.trim()||b.brand!==brandName||!fields.every(k=>typeof b[k]==="string"&&b[k].trim()&&b[k].length<=500)||!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(b.support))return null;
 if(typeof b.releaseId!=="string"||!Object.hasOwn(catalog.releases||{},b.releaseId))return null;
 const release=catalog.releases[b.releaseId];
 if(release?.status!=="approved"||typeof release.approvalRef!=="string"||!release.approvalRef.trim()||!Number.isSafeInteger(release.revision)||release.revision<1||typeof release.sourceLocale!=="string"||!kinds.every(k=>release.documents?.[k]?.[release.sourceLocale]?.status==="approved"))return null;
 const byLocale=release.documents[kind];
 const selected=byLocale[locale]?.status==="approved"?locale:release.sourceLocale;
 const document=byLocale[selected];
 if(document?.status!=="approved"||typeof document.approvalRef!=="string"||!document.approvalRef.trim()||document.sourceRevision!==release.revision||!Array.isArray(document.blocks)||document.blocks.length===0||document.blocks.length>10000)return null;
 const replacements={brand:b.brand,operator:b.operator,registration:b.registration,address:b.address,jurisdiction:b.jurisdiction,support:b.support,domain:host};
 const blocks=[];
 for(const block of document.blocks){
   if(!["heading","paragraph","list"].includes(block?.type)||typeof block.text!=="string"||!block.text.trim())return null;
   let invalid=false;
   const content=block.text.replace(/\{\{([a-z]+)\}\}/g,(_,key)=>{if(!Object.hasOwn(replacements,key)){invalid=true;return "";}return replacements[key];});
   if(invalid||/\{\{|\}\}/.test(content))return null;
   blocks.push({type:block.type,text:content});
 }
 return {blocks,revision:release.revision,releaseId:b.releaseId,locale:selected,isTranslation:selected!==release.sourceLocale,operator:b.operator,registration:b.registration,address:b.address,jurisdiction:b.jurisdiction,support:b.support,domain:host};
}
