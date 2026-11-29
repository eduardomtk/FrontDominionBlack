import React,{useState,useEffect,useMemo,useRef,useCallback} from 'react';
import {useNavigate,useLocation} from 'react-router-dom';
import {TradingAuthContext} from './context/TradingAuthContext';
import {AccountContext} from './context/AccountContext';
import {BalanceContext} from './context/BalanceContext';
import {TradeContext} from './context/TradeContext';
import {MarketConfigContext} from './context/MarketConfigContext';
import {UILoadingProvider} from './context/UILoadingContext';
import {PairUIProvider,usePairUI} from './context/PairUIContext';
import {CandleEngineProvider} from './context/CandleContext';
import {ChartViewProvider} from './context/ChartViewContext';
import {IndicatorsProvider} from './context/IndicatorsContext';
import TradingLayout from './components/layout/TradingLayout';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar/LeftSidebar';
import ChartWorkspace from './components/Chart/ChartWorkspace';
import RightTradePanel from './components/Trading/RightPanel/RightTradePanel';
import TradeHistory from './components/Trading/TradeHistory';
import ResultToastRenderer from './components/layout/UI/PageLoader/Toast/ResultToastRenderer';
import BottomStatusBar from './components/layout/BottomStatusBar/BottomStatusBar';
import useTradingViewport from './hooks/useTradingViewport';
import {useMarketStore} from './stores/market.store';
import {TenantMark,tenantTheme} from './TenantBrandV75';
import {formatCurrency} from './utils/currency';
import {quoteFor,freshQuote,expiryQuote,validSnapshot,toTrade} from './tenantDemoV80.mjs';
import SoundManager from './sound/SoundManager';
import './tenantTradeV80.css';
const empty=Object.freeze({active:[],history:[],balance:0,revision:-1});
const noop=()=>{};
const panelNames={deposit:'Depósito',withdraw:'Saque',wallet:'Carteiras',support:'Suporte',history:'Histórico'};
function DemoWorkspace({brand,scope,account,activePanel,setPanel,state,accountType,error,loading,refresh,resetDemo}){
 const nav=useNavigate(),viewport=useTradingViewport(),{symbol,timeframe}=usePairUI();
 const currency=account.currency;
 const real=account.customer?.wallets?.find(w=>w.account_type==='real');
 const money=v=>formatCurrency(Number(v||0),currency);
 const support=brand.support;
 const isHistory=activePanel==='history';
 const showWallet=activePanel&&!isHistory;
 useEffect(()=>{const open=e=>{if(e.detail?.id==='support')setPanel('support');};window.addEventListener('tradepro:overlay-open',open);return()=>window.removeEventListener('tradepro:overlay-open',open);},[setPanel]);
 const close=()=>setPanel(null);
 useEffect(()=>{if(!showWallet)return;const escape=e=>{if(e.key==='Escape')close();};window.addEventListener('keydown',escape);return()=>window.removeEventListener('keydown',escape);},[showWallet,setPanel]);
 return <div className="wl80-trade" style={tenantTheme(brand)}>
  <TradingLayout viewport={viewport} header={<Header tenantMark={<TenantMark brand={brand}/>} onTenantProfile={()=>nav('/profile')} onOpenWallet={setPanel}/>}
   leftPanel={<Sidebar activePanel={activePanel} setActivePanel={setPanel}/>}
   chart={<><ChartWorkspace tenantScope={scope} tenantLogo={brand.assets?.logo||null}/><div className="wl80-mode">{accountType==='DEMO'?'CONTA DEMO · SALDO VIRTUAL':'CONTA REAL · MOVIMENTAÇÃO INDISPONÍVEL'}</div>{error&&<div className="wl80-notice" role="alert">{error}<button onClick={refresh}>Atualizar</button></div>}{loading&&<div className="wl80-notice">Carregando sua carteira…</div>}</>}
   rightPanel={<RightTradePanel/>} bottomPanel={<BottomStatusBar/>}/>
  <ResultToastRenderer/>
  {isHistory&&<TradeHistory onClose={close} onOpenSummary={()=>setPanel('wallet')}/>}
  {showWallet&&<div className="wl80-overlay" onClick={close}><section className="wl80-wallet" role="dialog" aria-modal="true" aria-label={panelNames[activePanel]||'Minha conta'} onClick={e=>e.stopPropagation()}>
   <header><h2>{panelNames[activePanel]||'Minha conta'}</h2><button type="button" aria-label="Fechar" onClick={close}>×</button></header>
   <nav>{['deposit','withdraw','wallet','history','support'].map(p=><button type="button" key={p} className={p===activePanel?'selected':''} onClick={()=>setPanel(p)}>{panelNames[p]}</button>)}</nav>
   <div className="wl80-wallet-body">
   {activePanel==='deposit'&&<><h3>Depósito</h3><p>Pix</p><div className="wl80-wallet-card"><strong>Conta real: {money(real?.balance)}</strong><p>O meio de pagamento desta corretora ainda não está habilitado. Nenhuma cobrança será gerada.</p><button type="button" disabled>Gerar Pix</button></div></>}
   {activePanel==='withdraw'&&<><h3>Saque</h3><div className="wl80-wallet-card"><strong>Saldo disponível: {money(real?.balance)}</strong><p>Saques não estão habilitados nesta corretora. O saldo demo não pode ser sacado.</p><button type="button" disabled>Solicitar saque</button></div></>}
   {activePanel==='wallet'&&<><div className="wl80-wallet-card"><h3>Conta real</h3><strong>{money(real?.balance)}</strong><p>Bônus: {money(real?.balance_bonus)}</p></div><div className="wl80-wallet-card"><h3>Conta demo</h3><strong>{loading?'—':money(state.balance)}</strong><p>Saldo exclusivamente virtual.</p><button type="button" onClick={resetDemo} disabled={loading||state.active.length>0}>Restaurar saldo demo</button></div><button type="button" onClick={()=>setPanel('history')}>Histórico de operações</button></>}
   {activePanel==='support'&&<><h3>Atendimento</h3>{support?<p><a href={'mailto:'+support}>{support}</a></p>:<p>Endereço de suporte ainda não configurado.</p>}<p>Para verificar seu e-mail ou consultar os dados da conta, acesse seu perfil.</p><button type="button" onClick={()=>nav('/profile')}>Meu perfil</button></>}
   </div>
  </section></div>}
 </div>;
}
export default function TenantTradeV80({brand,domain,account,api,readSession,logout}){
 const nav=useNavigate(),location=useLocation();
 const [resultQueue,setResultQueue]=useState([]);const claimed=useRef(new Set());
 const [state,setState]=useState(empty),[loading,setLoading]=useState(true),[error,setError]=useState(''),[accountType,setAccountType]=useState('DEMO');
 const stateRef=useRef(empty),pending=useRef(false),alive=useRef(true),lastPoll=useRef(0);
 const activePanel=panelNames[location.pathname.slice(1)]?location.pathname.slice(1):null;
 const setPanel=useCallback(p=>nav(p&&panelNames[p]?'/'+p:'/trade',{replace:true}),[nav]);
 const scope=`${domain}:${account.id}`;
 const session=useRef(readSession);session.current=readSession;
 const run=useCallback(async(command,payload={},quiet=false)=>{
  if(pending.current||!alive.current)return null;
  pending.current=true;
  try{
   const r=await api('demo',{session:session.current(),command,payload});
   if(!validSnapshot(r.result,account,domain))throw Error('Resposta da carteira recusada.');
   if(!alive.current)return null;
   if(Number(r.result.revision)>=Number(stateRef.current.revision)){const previous=stateRef.current;const pendingIds=new Set(previous.active.map(t=>t.id));const closed=r.result.history.filter(t=>pendingIds.has(t.id)&&['WIN','LOSS'].includes(t.result)).map(t=>({key:t.id,result:toTrade(t)}));if(closed.length)setResultQueue(q=>[...q,...closed.filter(t=>!q.some(x=>x.key===t.key))]);stateRef.current=r.result;setState(r.result);}
   setLoading(false);setError('');return r.result;
  }catch(e){if(alive.current){setLoading(false);if(!quiet||stateRef.current.revision<0)setError(e.message||'Não foi possível consultar a carteira.');}return null;}
  finally{pending.current=false;}
 },[api,account.id,account.tenant_id,account.currency,domain]);
 useEffect(()=>{alive.current=true;lastPoll.current=Date.now();void run('state');return()=>{alive.current=false;};},[run]);
 // Keep every active position subscribed, even when the user changes the visible asset.
 const pinKey=state.active.map(t=>`${t.symbol}|${t.timeframe}`).sort().join(',');
 useEffect(()=>{const keys=[...new Set(pinKey.split(',').filter(Boolean))];const store=useMarketStore.getState();for(const key of keys){const [pair,timeframe]=key.split('|');store.pinPair({pair,timeframe});}return()=>{for(const key of keys){const [pair,timeframe]=key.split('|');useMarketStore.getState().unpinPair({pair,timeframe});}};},[pinKey]);
 useEffect(()=>{const interval=setInterval(()=>{
   if(pending.current||!alive.current)return;
   const store=useMarketStore.getState(),now=Number(store.getServerNowMs?.()||Date.now());
   for(const t of stateRef.current.active){const expires=Date.parse(t.expires_at),q=quoteFor(store,t.symbol,t.timeframe);if(expiryQuote(q,expires,now)){void run('close',{id:t.id,price:q.price,quote_ms:q.ms},true);return;}}
   if(Date.now()-lastPoll.current>12000){lastPoll.current=Date.now();void run('state',{},true);}
  },500);return()=>clearInterval(interval);},[run]);
 useEffect(()=>{const unlock=async()=>{try{await SoundManager.unlockFromUserGesture?.();await SoundManager.init?.();}catch{}};window.addEventListener('pointerdown',unlock,{once:true});return()=>window.removeEventListener('pointerdown',unlock);},[]);
 const openTrade=useCallback(t=>{
   if(accountType!=='DEMO'){setError('A conta real ainda não está disponível. Selecione a conta demo.');return;}
   if(stateRef.current.revision<0){setError('Carregue a carteira antes de operar.');return;}
   const store=useMarketStore.getState();const now=Number(store.getServerNowMs?.()||Date.now());
   // The original panel's timeframe field is the expiration interval; find the subscribed chart feed.
   const chartTf=t.quoteTimeframe;
   const q=chartTf?quoteFor(store,t.symbol,chartTf):null;
   if(!freshQuote(q,now)){setError('Cotação atual indisponível. Aguarde a atualização do gráfico.');return;}
   void run('open',{id:crypto.randomUUID(),symbol:t.symbol,timeframe:chartTf,expiration_label:t.expirationLabel,direction:t.direction,amount:t.amount,price:q.price,expires_ms:t.expirationTime});
 },[run,accountType]);
 const resetDemo=useCallback(()=>run('reset'),[run]);
 const auth=useMemo(()=>({tenantDemo:true,user:{id:account.id,email:account.email},profile:{currency:account.currency,country_code:account.country_code,email:account.email,email_verified:account.email_verified},loading:false,sessionReady:true,profileReady:true,isAuthenticated:true,avatarUrl:null,signOut:async()=>{await logout();return {error:null};}}),[account,logout]);
 const balance=useMemo(()=>({balance:accountType==='DEMO'?Number(state.balance):0,ready:!loading&&state.revision>=0,readyByType:{DEMO:state.revision>=0,REAL:true},balances:{REAL:0,DEMO:Number(state.balance)},realBalance:0,demoBalance:Number(state.balance),resetDemoBalance:resetDemo}),[state,loading,accountType,resetDemo]);
 const acknowledgeResult=useCallback(key=>setResultQueue(q=>q.filter(t=>t.key!==key)),[]);const claimResultSound=useCallback(key=>{if(claimed.current.has(key))return false;claimed.current.add(key);return true;},[]);
 const trades=useMemo(()=>({allActiveTrades:state.active.map(toTrade),activeTrades:accountType==='DEMO'?state.active.map(toTrade):[],trades:accountType==='DEMO'?state.history.map(toTrade):[],maxTrades:3,openTrade,resultQueue,acknowledgeResult,claimResultSound}),[state,accountType,openTrade,resultQueue,acknowledgeResult,claimResultSound]);
 const market=useMemo(()=>({configs:new Map(),getConfig:()=>null,getPayoutPct:()=>92,getPayoutRate:()=>.92,getOpenState:()=>({isOpen:true,reason:'demo'}),getSessions:()=>[],loading:false}),[]);
 return <TradingAuthContext.Provider value={auth}><AccountContext.Provider value={{accountType,accountReady:true,switchAccount:setAccountType}}><BalanceContext.Provider value={balance}><TradeContext.Provider value={trades}><MarketConfigContext.Provider value={market}><UILoadingProvider><PairUIProvider><CandleEngineProvider><ChartViewProvider userId={scope}><IndicatorsProvider><DemoWorkspace brand={brand} scope={scope} account={account} activePanel={activePanel} setPanel={setPanel} state={state} accountType={accountType} error={error} loading={loading} refresh={()=>run('state')} resetDemo={resetDemo}/></IndicatorsProvider></ChartViewProvider></CandleEngineProvider></PairUIProvider></UILoadingProvider></MarketConfigContext.Provider></TradeContext.Provider></BalanceContext.Provider></AccountContext.Provider></TradingAuthContext.Provider>;
}
