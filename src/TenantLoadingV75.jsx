import React from 'react';
import {useTranslation} from 'react-i18next';
import {earlyUi,localizeUiMessage} from './i18n/uiMessageV165.js';
import styles from './components/LoadingScreen.module.css';
import {TenantMark,tenantTheme} from './TenantBrandV75.jsx';
import './whiteLabelV74.css';
export default function TenantLoadingV75({brand,error='',retry}){const {t,i18n}=useTranslation('uiV165');const tr=k=>i18n?.isInitialized?t(k):earlyUi(k);return <div className={styles.root} role={error?'alert':'status'} aria-label={error?localizeUiMessage(error):tr('loading_platform')} aria-busy={!error} style={{...tenantTheme(brand),color:'#fff',fontFamily:'system-ui,sans-serif'}}><div className={styles.brandWrap}>{brand&&<div className={styles.logo}><TenantMark brand={brand}/></div>}{error?<div style={{maxWidth:340,padding:20,textAlign:'center',fontSize:14,lineHeight:1.6}}><p>{localizeUiMessage(error)}</p><button type="button" onClick={retry||(()=>window.location.reload())} style={{marginTop:16,padding:'10px 20px',borderRadius:8,border:'1px solid #475569',background:'#15202e',color:'#fff',cursor:'pointer'}}>{tr('retry')}</button></div>:<><div className={styles.loaderWrap}><div className={styles.spinner} style={{borderTopColor:brand?.primary||'#fff'}}/></div><span className={styles.srOnly}>{tr('loading_platform')}</span></>}</div></div>;}
