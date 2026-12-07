import React from "react";
import {useLocation,useNavigate} from "react-router-dom";
import {useTranslation} from "react-i18next";
import {getLocale} from "../i18n/locale";
import {legalLocales,legalLabels,legalFiles,legalDocument} from "./legalDocumentsV167.mjs";
import {legalMasterV168} from "./legalMasterV168.mjs";
import {resolveSharedLegal} from "./resolveSharedLegalV168.mjs";
import {interimLegal} from "./interimLegalV171.mjs";
import "./legalViewerV167.css";
export default function LegalViewer({kind,brand=null}){
 const location=useLocation(),navigate=useNavigate(),{i18n}=useTranslation();
 const requested=new URLSearchParams(location.search).get("lang");
 const locale=legalLocales.includes(requested)?requested:legalLocales.includes(i18n.resolvedLanguage)?i18n.resolvedLanguage:getLocale();
 const t=legalLabels(locale),name=brand?.name||"Dominion Black";
 const shared=resolveSharedLegal(legalMasterV168,kind,locale,window.location.hostname,name);
 const doc=shared||legalDocument(kind,brand);
 const interim=!doc?interimLegal(locale,kind):null;
 const path=(k,l=locale)=>"/"+k+"?lang="+encodeURIComponent(l);
 const displayLanguage=l=>{try{return new Intl.DisplayNames([l],{type:"language"}).of(l)||l;}catch{return l;}};
 return <main className="legal167-page" lang={locale} dir={locale==="ar-AE"?"rtl":"ltr"}>
  <header className="legal167-head">
   <div className="legal167-identity"><strong>{name}</strong><span>{t.title}</span></div>
   <div className="legal167-controls">
    <a href="/">{t.home}</a>
    <label>{t.language}<select value={locale} onChange={e=>navigate(path(kind,e.target.value),{replace:true})}>{legalLocales.map(l=><option key={l} value={l}>{displayLanguage(l)} ({l})</option>)}</select></label>
   </div>
  </header>
  <nav className="legal167-nav" aria-label={t.title}>{Object.keys(legalFiles).map(k=><a key={k} href={path(k)} aria-current={k===kind?"page":undefined}>{t[k]}</a>)}</nav>
  <article className="legal167-paper">
   <div className="legal167-dochead"><div><p className="legal167-brand">{name}</p><h1>{t[kind]}</h1>{doc&&<p className="legal167-meta">{shared?shared.locale:t.originalLabel}{Number.isSafeInteger(doc.revision)?" · "+t.revision+" "+doc.revision:""}{shared?" · "+shared.releaseId:""}</p>}</div></div>
   {!doc?<>{interim?<section lang={locale} dir={locale==="ar-AE"?"rtl":"ltr"}>
    <div className="legal167-notice" role="status"><strong>{interim.heading}</strong><p>{interim.notice}</p></div>
    <dl className="legal167-operator"><dt>{interim.operator}</dt><dd>—</dd><dt>{interim.registration}</dt><dd>—</dd><dt>{interim.address}</dt><dd>—</dd><dt>{interim.jurisdiction}</dt><dd>—</dd><dt>{interim.support}</dt><dd>{brand?.supportReady&&brand.support?<a href={"mailto:"+brand.support}>{brand.support}</a>:"—"}</dd></dl>
    <div className="legal167-text legal168-structured"><p>{interim.body}</p></div>
    <div className="legal167-actions"><button type="button" onClick={()=>window.print()}>{t.print}</button></div>
   </section>:<section className="legal167-notice" role="status"><p>{t.missing}</p><p>{t.support}</p></section>}</>:<>
    {(!shared||shared.locale!==locale)&&<section className="legal167-notice"><p>{t.original}</p><p>{t.support}</p></section>}
    {shared&&<div className="legal167-operator" dir="auto"><strong>{shared.operator}</strong><span>{shared.registration}</span><span>{shared.address}</span><span>{shared.jurisdiction}</span><span>{shared.domain}</span><a href={"mailto:"+shared.support}>{shared.support}</a></div>}
    {doc.pdf?<><div className="legal167-actions"><a href={doc.pdf} target="_blank" rel="noopener noreferrer">{t.open}</a><a href={doc.pdf} download>{t.download}</a></div><object className="legal167-pdf" data={doc.pdf} type="application/pdf" aria-label={t[kind]}><a href={doc.pdf}>{t.open}</a></object></>:<>
     <div className="legal167-actions"><button type="button" onClick={()=>window.print()}>{t.print}</button></div>
     {shared?<div className="legal167-text legal168-structured" lang={shared.locale} dir={shared.locale==="ar-AE"?"rtl":"ltr"}>{shared.blocks.map((block,index)=>block.type==="heading"?<h2 key={index}>{block.text}</h2>:block.type==="list"?<p className="legal168-list" key={index}>{block.text}</p>:<p key={index}>{block.text}</p>)}</div>:<div className="legal167-text" dir="auto">{doc.text}</div>}
    </>}
   </>}
  </article>
 </main>;
}
