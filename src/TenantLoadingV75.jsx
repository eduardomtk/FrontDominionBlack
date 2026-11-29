import React from 'react';
import styles from './components/LoadingScreen.module.css';
import {TenantMark,tenantTheme} from './TenantBrandV75.jsx';
import './whiteLabelV74.css';
export default function TenantLoadingV75({brand}){return <div className={styles.root} role="status" aria-label="Carregando plataforma" aria-busy="true" style={{...tenantTheme(brand),color:'#fff'}}><div className={styles.brandWrap}>{brand&&<div className={styles.logo}><TenantMark brand={brand}/></div>}<div className={styles.loaderWrap}><div className={styles.spinner} style={{borderTopColor:brand?.primary||'#fff'}}/></div><span className={styles.srOnly}>Carregando</span></div></div>;}
