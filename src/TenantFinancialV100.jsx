import React,{useEffect,useState} from 'react';
import {validateReadModel} from './readModelV100.mjs';
const endpoint='https://beursdyetpergapvpxco.supabase.co/functions/v1/wl-read-central-v100';
const labels={deposits:'Depósitos',withdrawals:'Saques',bonuses:'Bônus',trades:'Operações reais',adjustments:'Ajustes administrativos'};
const statuses={admin_credit:'Crédito administrativo',admin_debit:'Débito administrativo',created:'Criado',pending:'Pendente',approved:'Aprovado',credited:'Creditado',review:'Em revisão',rejected:'Rejeitado',cancelled:'Cancelado',expired:'Expirado',refunded:'Estornado',charged_back:'Contestação',requested:'Solicitado',reserved:'Reservado',processing:'Processando',paid:'Pago',failed:'Falhou',active:'Ativo',completed:'Concluído',exhausted:'Esgotado',open:'Aberta',settled:'Liquidada',voided:'Anulada'};
const format=(n,c)=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:c}).format(Number(n));
export default function TenantFinancialV100({scope}){
 const {tenantId,domain,userId,readSession}=scope;
 const [state,setState]=useState({loading:true,data:null,error:''}),[retry,setRetry]=useState(0);
 useEffect(()=>{let alive=true;const controller=new AbortController();setState({loading:true,data:null,error:''});
 (async()=>{try{const session=readSession();if(!/^[a-f0-9]{64}$/.test(session))throw Error('Sessão encerrada.');
 const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({mode:'customer',tenant_id:tenantId,domain,session}),cache:'no-store',credentials:'omit',signal:AbortSignal.any([controller.signal,AbortSignal.timeout(30000)])});
 if(!r.ok)throw Error(r.status===401?'Sessão inválida. Entre novamente.':'Consulta financeira indisponível.');
 const data=validateReadModel(await r.json(),{tenantId,domain,userId,mode:'customer'});if(alive)setState({loading:false,data,error:''});
 }catch(e){if(alive)setState({loading:false,data:null,error:e.message||'Consulta indisponível.'});}})();return()=>{alive=false;controller.abort();};},[tenantId,domain,userId,readSession,retry]);
 return <details style={{padding:'10px 16px',color:'#b8c5d5',borderBottom:'1px solid rgba(148,163,184,.18)'}}><summary style={{cursor:'pointer',fontWeight:600}}>Extrato real · consulta</summary><p>Depósitos, saques e negociação real ainda não habilitados. Ajustes administrativos são registrados separadamente de depósitos.</p><button type="button" disabled={state.loading} onClick={()=>setRetry(x=>x+1)}>Atualizar extrato</button>{state.loading&&<p role="status">Consultando registros...</p>}{state.error&&<p role="alert">{state.error}</p>}{state.data&&Object.entries(labels).map(([key,label])=><section key={key} style={{padding:'8px 0'}}><strong>{label}</strong>{state.data[key].length===0?<p>Nenhum registro encontrado.</p>:<><p>Até 20 registros recentes</p>{state.data[key].map(row=><div key={row.id} style={{display:'flex',justifyContent:'space-between',gap:8,padding:'5px 0',flexWrap:'wrap'}}><span>{row.symbol?row.symbol+' · ':''}{row.result||statuses[row.status]||row.status}{key==='bonuses'&&` · Rollover: ${row.rollover_progress} / ${row.rollover_target}`}</span><strong>{format(row.amount,row.currency)}</strong></div>)}</>}</section>)}</details>;
}
