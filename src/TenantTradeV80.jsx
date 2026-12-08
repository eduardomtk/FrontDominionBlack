import {MaintenanceProvider,useMaintenance} from './context/MaintenanceContext';
import MaintenanceOverlay from './components/Maintenance/MaintenanceOverlay';
import React,{useState,useEffect,useMemo,useRef,useCallback} from 'react';
import {useNavigate,useLocation} from 'react-router-dom';
import {TradingAuthContext} from './context/TradingAuthContext';
import {AccountContext} from './context/AccountContext';
import {BalanceContext} from './context/BalanceContext';
import {TradeContext} from './context/TradeContext';
import {MarketConfigContext,useMarketConfigs} from './context/MarketConfigContext';
import {LocaleProvider} from './context/LocaleContext';
import I18nBridge from './i18n/I18nBridge.jsx';
import {supabase} from './services/supabaseClient';
import WalletModal from './components/WalletModal/WalletModal';
import ProfileModal from './components/WalletModal/ProfileModal';
import SupportModal from './components/SupportModal/SupportModal';
import {catalogModel,marketView,pickOpenSymbol,validProfile,jpegData} from './tenantServicesV81.mjs';
import TenantLoading from './TenantLoadingV75.jsx';
import {confirmedDemo,realWallet,accountPref,saveAccountPref,profileTab as normalizeTab} from './tenantStartupV82.mjs';
import {UILoadingProvider,useUILoading} from './context/UILoadingContext';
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
import {quoteFor,freshQuote,expiryQuote,toTrade} from './tenantDemoV80.mjs';
import {useTenantReadV109} from './useTenantReadV109.js';
import {toTenantTrade} from './tenantReadV109.mjs';
import {useTenantRealTradeV110} from './useTenantRealTradeV110.js';
import {toRealTrade} from './tenantRealTradeV110.mjs';
import SoundManager from './sound/SoundManager';
import './tenantTradeV80.css';
const empty=Object.freeze({active:[],history:[],balance:null,revision:-1});
const panelNames={deposit:'Depósito',withdraw:'Saque',wallet:'Histórico',support:'Suporte',history:'Histórico',profile:'Perfil'};
function useSharedMarket(domain,tenantId){const [snapshot,setSnapshot]=useState(null),[now,setNow]=useState(Date.now);useEffect(()=>{let active=true,busy=false;const load=async()=>{if(busy)return;busy=true;try{const {data,error}=await supabase.rpc('db_wl_market_catalog_v105',{p_domain:domain});if(error)throw error;if(data?.domain!==domain||data?.tenant_id!==tenantId)throw Error('Catálogo de outra corretora recusado.');const next=catalogModel(data);if(active){setSnapshot(next);setNow(Date.now());}}catch{if(active)setSnapshot(null);}finally{busy=false;}};void load();const poll=setInterval(load,4000),tick=setInterval(()=>setNow(Date.now()),1000);return()=>{active=false;clearInterval(poll);clearInterval(tick);};},[domain,tenantId]);return useMemo(()=>marketView(snapshot,now),[snapshot,now]);}
function DemoWorkspace({brand,scope,account,activePanel,setPanel,state,real,accountType,error,refresh,resetDemo,tenantProfile,financialScope,historyStatus,walletStatus}){
 const viewport=useTradingViewport(),{symbol,setSymbol}=usePairUI(),market=useMarketConfigs(),{isGlobalLoading}=useUILoading();
 const [profileTab,setProfileTab]=useState('perfil');
 const showProfile=useCallback(tab=>{setProfileTab(normalizeTab(tab));setPanel('profile');},[setPanel]);
 const wallet=useMemo(()=>({history:state.history,real,kycCommand:tenantProfile.kycCommand,financialScope,walletStatus}),[state.history,real,tenantProfile.kycCommand,financialScope,walletStatus]);
 const openWallet=['deposit','withdraw','wallet'].includes(activePanel);
 const close=useCallback(()=>{setPanel(null);window.dispatchEvent(new CustomEvent('tradepro:overlay-close',{detail:{id:activePanel}}));},[activePanel,setPanel]);
 useEffect(()=>{const chosen=pickOpenSymbol(market,symbol);if(symbol&&chosen&&chosen!==symbol)setSymbol(chosen);},[market,symbol,setSymbol]);
 useEffect(()=>{const open=e=>{if(e.detail?.id==='support')setPanel('support');};window.addEventListener('tradepro:overlay-open',open);return()=>window.removeEventListener('tradepro:overlay-open',open);},[setPanel]);
 return <div className="wl80-trade" style={tenantTheme(brand)}>
  <TradingLayout viewport={viewport} header={<Header tenantMark={<TenantMark brand={brand}/>} onTenantProfile={showProfile} onOpenWallet={setPanel}/>}
   leftPanel={<Sidebar activePanel={activePanel} setActivePanel={setPanel}/>}
   chart={<><ChartWorkspace tenantScope={scope} tenantLogo={brand.assets?.chart||'/backgrounds/trade_pro.jpg'}/>{error&&<div className="wl80-notice" role="alert">{error}<button onClick={refresh}>Atualizar</button></div>}</>}
   rightPanel={<RightTradePanel/>} bottomPanel={<BottomStatusBar/>}/>
  <MaintenanceOverlay/>
  <ResultToastRenderer/>
  {isGlobalLoading&&<TenantLoading brand={brand}/> }
  {activePanel==='history'&&<TradeHistory onClose={close} onOpenSummary={()=>setPanel('wallet')} historyStatus={historyStatus}/>}
  {openWallet&&<WalletModal key={activePanel} isOpen initialTab={activePanel==='wallet'?'history':activePanel} initialHistoryKind={activePanel==='wallet'?'ops':'deposit'} onClose={close} onGoProfile={showProfile} tenantWallet={wallet}/>}
  {activePanel==='profile'&&<ProfileModal isOpen initialTab={profileTab} onClose={close} tenantProfile={tenantProfile}/>}
  {activePanel==='support'&&<SupportModal isOpen onClose={close} tenantMark={<TenantMark brand={brand}/>} tenantSupport={brand.support} tenantSupportReady={brand.supportReady}/>}
 </div>;
}
export default function TenantTradeV80(props){return <MaintenanceProvider key={props.domain} domain={props.domain}><TenantTradeInner {...props}/></MaintenanceProvider>;}
function TenantTradeInner({brand,domain,account,api,readSession,logout,requestVerify,refreshAccount}){
 const maintenance=useMaintenance();
 const nav=useNavigate(),location=useLocation();
 const [resultQueue,setResultQueue]=useState([]);const claimed=useRef(new Set());
 const [state,setState]=useState(()=>confirmedDemo(account.demo,account,domain)?account.demo:empty),[error,setError]=useState(''),[accountType,setAccountType]=useState(()=>accountPref(undefined,domain,account.id));
 const [real,setReal]=useState(()=>realWallet(account,domain));
 const financialScope=useMemo(()=>({tenantId:account.tenant_id,domain,userId:account.id,currency:account.currency,readSession}),[account.tenant_id,account.id,account.currency,domain,readSession]);
 const onRealResults=useCallback(closed=>setResultQueue(q=>[...q,...closed.filter(t=>!q.some(x=>x.key===t.key))]),[]);
 const realTrade=useTenantRealTradeV110(financialScope,accountType==='REAL',onRealResults);
 const realSnapshot=realTrade.snapshot;
 const displayedReal=useMemo(()=>accountType==='REAL'&&realSnapshot?{currency:realSnapshot.currency,balance:realSnapshot.balance,cash:realSnapshot.cash,bonus:realSnapshot.bonus}:real,[realSnapshot,real,accountType]);
 const walletRead=useTenantReadV109(financialScope,{view:'wallet',interval:3000});
 useEffect(()=>{if(walletRead.data?.wallet)setReal(walletRead.data.wallet);},[walletRead.data]);
 const stateRef=useRef(state),pending=useRef(false),alive=useRef(true),lastPoll=useRef(Date.now());
 const [demoBusy,setDemoBusy]=useState(false);
 const [bootError,setBootError]=useState('');
 const switchAccount=useCallback(type=>{if(!['REAL','DEMO'].includes(type))return;saveAccountPref(undefined,domain,account.id,type);setAccountType(type);},[domain,account.id]);
 const activePanel=panelNames[location.pathname.slice(1)]?location.pathname.slice(1):null;
 const historyRead=useTenantReadV109(financialScope,{view:'trades',account:accountType,enabled:activePanel==='history',interval:5000});
 const readTrades=useMemo(()=>historyRead.data?.trades.map(toTenantTrade)??[],[historyRead.data]);
 const setPanel=useCallback(p=>nav(p&&panelNames[p]?'/'+p:'/traderoom',{replace:true}),[nav]);
 const scope=`${domain}:${account.id}`;
 const market=useSharedMarket(domain,account.tenant_id);
 const [details,setDetails]=useState(null),[profileLoading,setProfileLoading]=useState(true),[profileError,setProfileError]=useState('');
 const identityRef=useRef(account);identityRef.current=account;
 const profileCommand=useCallback(async(command,payload={})=>{const token=readSession();const r=await api('profile',{session:token,command,payload});if(readSession()!==token||!validProfile(r.result,identityRef.current,domain))throw Error('Resposta do perfil recusada.');setDetails(previous=>{if(previous?.tenant_id===r.result.tenant_id&&previous?.user_id===r.result.user_id&&Date.parse(previous.updated_at)>Date.parse(r.result.updated_at))return previous;return r.result;});return r.result;},[api,domain,readSession]);
 const profileReadFlight=useRef(null);
 const refreshProfile=useCallback(async()=>{const token=readSession();if(profileReadFlight.current?.token===token)return profileReadFlight.current.task;setProfileLoading(true);setProfileError('');const task=(async()=>{try{return await profileCommand('read');}catch(e){if(readSession()===token)setProfileError(e.message||'Não foi possível carregar o perfil.');return null;}finally{if(readSession()===token)setProfileLoading(false);}})();profileReadFlight.current={token,task};try{return await task;}finally{if(profileReadFlight.current?.task===task)profileReadFlight.current=null;}},[profileCommand,readSession]);
 useEffect(()=>{void refreshProfile().catch(()=>{});},[refreshProfile]);
 // Reload centrally managed profile when the customer opens the profile panel.
 useEffect(()=>{if(activePanel==='profile')void refreshProfile().catch(()=>{});},[activePanel,refreshProfile]);
 const upsertProfile=useCallback(async(fields)=>{try{const result=await profileCommand('save',fields);return {error:null,profile:result.details};}catch(error){return {error};}},[profileCommand]);
 const [kycSnapshot,setKycSnapshot]=useState(null),kycReadFlight=useRef(null);
 const kycCommand=useCallback(async(command,payload={})=>{const token=readSession(),identity=identityRef.current;const isStatus=command==='status';if(isStatus&&kycReadFlight.current?.token===token)return kycReadFlight.current.task;
  const task=(async()=>{const r=await api('kyc',{session:token,command,payload});const v=r.result;if(readSession()!==token||identityRef.current.id!==identity.id||identityRef.current.tenant_id!==identity.tenant_id||v?.tenant_id!==identity.tenant_id||v.domain!==domain||v.user_id!==identity.id)throw Error('Resposta da verificação recusada.');if(isStatus)setKycSnapshot({token,value:v});else setKycSnapshot(null);return v;})();
  if(isStatus)kycReadFlight.current={token,task};try{return await task;}finally{if(kycReadFlight.current?.task===task)kycReadFlight.current=null;}
 },[api,readSession,domain]);
 // Warm the status once per mounted authenticated workspace; the modal revalidates on open.
 useEffect(()=>{void kycCommand('status').catch(()=>{});},[kycCommand]);
 const confirmedKyc=kycSnapshot?.token===readSession()?kycSnapshot.value:null;
 const tenantProfile=useMemo(()=>({kycCommand,kycSnapshot:confirmedKyc,profileSnapshotReady:!!details,requestVerify,profileError,refreshProfile,uploadAvatar:async blob=>profileCommand('avatar',{avatar:await jpegData(blob)}),changePassword:async(old_password,new_password)=>{try{await api('change_password',{session:readSession(),old_password,new_password});return {error:null};}catch(error){return {error};}}}),[kycCommand,confirmedKyc,details,requestVerify,profileCommand,api,domain,profileError,refreshProfile,readSession]);
 const session=useRef(readSession);session.current=readSession;
 const run=useCallback(async(command,payload={},quiet=false)=>{
  if(!alive.current)return null;
  if(pending.current){if(command==='open')setError('Aguarde a confirmação da solicitação anterior.');return null;}
  pending.current=true;
  if(command==='open')setDemoBusy(true);
  try{
   const requestSession=session.current();
   const requestStarted=performance.now();
   const r=await api('demo',{session:requestSession,tenant_id:account.tenant_id,command,payload});
   if(session.current()!==requestSession)throw Error('Resposta fora da sessão autenticada.');
   if(command==='open')console.debug('[TradeLatency] confirmação demo (ms)',Math.round(performance.now()-requestStarted));
   if(!confirmedDemo(r.result,account,domain))throw Error('Resposta da carteira recusada.');
   if(!alive.current)return null;
   if(Number(r.result.revision)>=Number(stateRef.current.revision)){const previous=stateRef.current;const pendingIds=new Set(previous.active.map(t=>t.id));const closed=r.result.history.filter(t=>pendingIds.has(t.id)&&['WIN','LOSS'].includes(t.result)).map(t=>({key:t.id,result:toTrade(t)}));if(closed.length)setResultQueue(q=>[...q,...closed.filter(t=>!q.some(x=>x.key===t.key))]);stateRef.current=r.result;setState(r.result);}
   setBootError('');setError('');return r.result;
  }catch(e){if(alive.current){if(stateRef.current.revision<0)setBootError(e.message||'Não foi possível consultar a carteira.');else if(!quiet)setError(e.message||'Não foi possível consultar a carteira.');}return null;}
  finally{pending.current=false;if(command==='open'&&alive.current)setDemoBusy(false);}
 },[api,account.id,account.tenant_id,account.currency,domain]);
 useEffect(()=>{alive.current=true;lastPoll.current=Date.now();if(stateRef.current.revision<0)void run('state');return()=>{alive.current=false;};},[run]);
 useEffect(()=>{if(walletRead.data)return;const next=realWallet(account,domain);if(next)setReal(next);else setBootError('Não foi possível confirmar a carteira real.');},[account,domain,walletRead.data]);
 const retryBoot=useCallback(async()=>{setBootError('');try{if(!realWallet(identityRef.current,domain)){const a=await refreshAccount();const w=realWallet(a,domain);if(!w||a.id!==account.id||a.tenant_id!==account.tenant_id)throw Error('Não foi possível confirmar a carteira real.');setReal(w);if(confirmedDemo(a.demo,a,domain)&&Number(a.demo.revision)>=Number(stateRef.current.revision)){stateRef.current=a.demo;setState(a.demo);}}if(stateRef.current.revision<0)await run('state');}catch(e){setBootError(e.message||'Não foi possível consultar a carteira.');}},[refreshAccount,domain,account.id,account.tenant_id,run]);
 // Keep every active position subscribed, even when the user changes the visible asset.
 const pinKey=[...new Set([...state.active,...(realSnapshot?.active||[])].map(t=>`${t.symbol}|${t.timeframe}`))].sort().join(',');
 const marketPins=useRef(new Set());
 useEffect(()=>{
  const next=new Set(pinKey.split(',').filter(Boolean)),prev=marketPins.current,store=useMarketStore.getState();
  for(const key of next)if(!prev.has(key)){const [pair,timeframe]=key.split('|');store.pinPair({pair,timeframe});}
  for(const key of prev)if(!next.has(key)){const [pair,timeframe]=key.split('|');store.unpinPair({pair,timeframe});}
  marketPins.current=next;
 },[pinKey]);
 useEffect(()=>()=>{for(const key of marketPins.current){const [pair,timeframe]=key.split('|');useMarketStore.getState().unpinPair({pair,timeframe});}marketPins.current=new Set();},[]);
 useEffect(()=>{const interval=setInterval(()=>{
   if(pending.current||!alive.current||stateRef.current.revision<0)return;
   const store=useMarketStore.getState(),now=Number(store.getServerNowMs?.()||Date.now());
   for(const t of stateRef.current.active){const expires=Date.parse(t.expires_at),q=quoteFor(store,t.symbol,t.timeframe);if(expiryQuote(q,expires,now)){void run('close',{id:t.id,price:q.price,quote_ms:q.ms},true);return;}}
   if(!document.hidden&&Date.now()-lastPoll.current>12000){lastPoll.current=Date.now();void run('state',{},true);}
  },500);return()=>clearInterval(interval);},[run]);
 useEffect(()=>{const unlock=async()=>{try{await SoundManager.unlockFromUserGesture?.();await SoundManager.init?.();}catch{}};window.addEventListener('pointerdown',unlock,{once:true});return()=>window.removeEventListener('pointerdown',unlock);},[]);
 const openTrade=useCallback(t=>{
   if(maintenance.tradingLocked){setError(maintenance.enabled?maintenance.message:'Não foi possível confirmar o estado de manutenção. Aguarde e tente novamente.');return;}
   if(!market.getOpenState(t.symbol).isOpen){setError('Mercado fechado.');return;}
   if(accountType==='REAL'){setError('');return realTrade.open(t);}
   if(stateRef.current.revision<0){setError('Carregue a carteira antes de operar.');return;}
   const store=useMarketStore.getState();const now=Number(store.getServerNowMs?.()||Date.now());
   // The original panel's timeframe field is the expiration interval; find the subscribed chart feed.
   const chartTf=t.quoteTimeframe;
   const q=chartTf?quoteFor(store,t.symbol,chartTf):null;
   if(!freshQuote(q,now)){setError('Cotação atual indisponível. Aguarde a atualização do gráfico.');return;}
   return run('open',{id:crypto.randomUUID(),symbol:t.symbol,timeframe:chartTf,expiration_label:t.expirationLabel,direction:t.direction,amount:t.amount,price:q.price,expires_ms:t.expirationTime});
 },[run,accountType,market,maintenance.tradingLocked,maintenance.enabled,maintenance.message,realTrade.open]);
 const resetDemo=useCallback(()=>run('reset'),[run]);
 const auth=useMemo(()=>({tenantDemo:true,user:{id:account.id,email:account.email},profile:{...details?.details,currency:account.currency,country_code:account.country_code,email:account.email,email_verified:account.email_verified,updated_at:details?.updated_at},loading:false,sessionReady:true,profileReady:!!details&&!profileLoading,profileLoading,isAuthenticated:true,avatarUrl:details?.avatar||brand.assets?.avatar||'/default-avatar.jpg',upsertProfile,refreshProfile,signOut:async()=>{await logout();return {error:null};}}),[account,logout,details,profileLoading,upsertProfile,refreshProfile,brand.assets?.avatar]);
 const balance=useMemo(()=>({balance:accountType==='DEMO'?state.balance:displayedReal?.balance??null,ready:state.revision>=0&&real!==null,readyByType:{DEMO:state.revision>=0,REAL:real!==null},balances:{REAL:displayedReal?.balance??null,DEMO:state.balance},realBalance:displayedReal?.balance??null,demoBalance:state.balance,resetDemoBalance:resetDemo}),[state,displayedReal,real,accountType,resetDemo]);
 const acknowledgeResult=useCallback(key=>setResultQueue(q=>q.filter(t=>t.key!==key)),[]);const claimResultSound=useCallback(key=>{if(claimed.current.has(key))return false;claimed.current.add(key);return true;},[]);
 const realActive=useMemo(()=>(realSnapshot?.active||[]).map(toRealTrade),[realSnapshot]);
 const realHistory=useMemo(()=>(realSnapshot?.history||[]).map(toRealTrade),[realSnapshot]);
 const trades=useMemo(()=>({allActiveTrades:[...state.active.map(toTrade),...realActive],activeTrades:accountType==='DEMO'?state.active.map(toTrade):realActive,trades:activePanel==='history'&&historyRead.data?readTrades:accountType==='DEMO'?state.history.map(toTrade):realHistory,maxTrades:3,tradePending:accountType==='REAL'?realTrade.busy:demoBusy,openTrade,resultQueue,acknowledgeResult,claimResultSound}),[state,realActive,realHistory,accountType,realTrade.busy,demoBusy,openTrade,resultQueue,acknowledgeResult,claimResultSound,activePanel,readTrades,historyRead.data]);
 if(!balance.ready)return <TenantLoading brand={brand} error={bootError} retry={retryBoot}/>;
 return <TradingAuthContext.Provider value={auth}><AccountContext.Provider value={{accountType,accountReady:true,switchAccount}}><BalanceContext.Provider value={balance}><TradeContext.Provider value={trades}><MarketConfigContext.Provider value={market}><UILoadingProvider><LocaleProvider><I18nBridge><PairUIProvider tenantScope={scope}><CandleEngineProvider><ChartViewProvider userId={scope}><IndicatorsProvider><DemoWorkspace brand={brand} scope={scope} account={account} activePanel={activePanel} setPanel={setPanel} state={state} real={displayedReal} accountType={accountType} error={error||(accountType==='REAL'?realTrade.error:'')} refresh={()=>{setError('');return accountType==='REAL'?realTrade.refresh():run('state');}} resetDemo={resetDemo} tenantProfile={tenantProfile} financialScope={financialScope} historyStatus={{loading:historyRead.loading,error:historyRead.error}} walletStatus={walletRead.error}/></IndicatorsProvider></ChartViewProvider></CandleEngineProvider></PairUIProvider></I18nBridge></LocaleProvider></UILoadingProvider></MarketConfigContext.Provider></TradeContext.Provider></BalanceContext.Provider></AccountContext.Provider></TradingAuthContext.Provider>;
}
