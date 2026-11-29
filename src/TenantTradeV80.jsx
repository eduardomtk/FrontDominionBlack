import React,{useState,useEffect,useMemo,useRef,useCallback} from 'react';
import {useNavigate,useLocation} from 'react-router-dom';
import {TradingAuthContext} from './context/TradingAuthContext';
import {AccountContext} from './context/AccountContext';
import {BalanceContext} from './context/BalanceContext';
import {TradeContext} from './context/TradeContext';
import {MarketConfigContext,useMarketConfigs} from './context/MarketConfigContext';
import {LocaleProvider} from './context/LocaleContext';
import {supabase} from './services/supabaseClient';
import WalletModal from './components/WalletModal/WalletModal';
import ProfileModal from './components/WalletModal/ProfileModal';
import SupportModal from './components/SupportModal/SupportModal';
import {catalogModel,marketView,pickOpenSymbol,validProfile,jpegData} from './tenantServicesV81.mjs';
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
import {quoteFor,freshQuote,expiryQuote,validSnapshot,toTrade} from './tenantDemoV80.mjs';
import SoundManager from './sound/SoundManager';
import './tenantTradeV80.css';
const empty=Object.freeze({active:[],history:[],balance:0,revision:-1});
const panelNames={deposit:'Depósito',withdraw:'Saque',wallet:'Histórico',support:'Suporte',history:'Histórico',profile:'Perfil'};
function useSharedMarket(){const [snapshot,setSnapshot]=useState(null),[now,setNow]=useState(Date.now);useEffect(()=>{let active=true,busy=false;const load=async()=>{if(busy)return;busy=true;try{const {data,error}=await supabase.rpc('db_wl_market_catalog_v81');if(error)throw error;const next=catalogModel(data);if(active){setSnapshot(next);setNow(Date.now());}}catch{if(active)setSnapshot(null);}finally{busy=false;}};void load();const poll=setInterval(load,4000),tick=setInterval(()=>setNow(Date.now()),1000);return()=>{active=false;clearInterval(poll);clearInterval(tick);};},[]);return useMemo(()=>marketView(snapshot,now),[snapshot,now]);}
function DemoWorkspace({brand,scope,account,activePanel,setPanel,state,accountType,error,loading,refresh,resetDemo,tenantProfile}){
 const viewport=useTradingViewport(),{symbol,setSymbol}=usePairUI(),market=useMarketConfigs();
 const [profileTab,setProfileTab]=useState('perfil');
 const wallet=useMemo(()=>({history:state.history}),[state.history]);
 const openWallet=['deposit','withdraw','wallet'].includes(activePanel);
 const close=useCallback(()=>{setPanel(null);window.dispatchEvent(new CustomEvent('tradepro:overlay-close',{detail:{id:activePanel}}));},[activePanel,setPanel]);
 useEffect(()=>{const chosen=pickOpenSymbol(market,symbol);if(symbol&&chosen&&chosen!==symbol)setSymbol(chosen);},[market,symbol,setSymbol]);
 useEffect(()=>{const open=e=>{if(e.detail?.id==='support')setPanel('support');};window.addEventListener('tradepro:overlay-open',open);return()=>window.removeEventListener('tradepro:overlay-open',open);},[setPanel]);
 return <div className="wl80-trade" style={tenantTheme(brand)}>
  <TradingLayout viewport={viewport} header={<Header tenantMark={<TenantMark brand={brand}/>} onTenantProfile={tab=>{setProfileTab(tab||'perfil');setPanel('profile');}} onOpenWallet={setPanel}/>}
   leftPanel={<Sidebar activePanel={activePanel} setActivePanel={setPanel}/>}
   chart={<><ChartWorkspace tenantScope={scope} tenantLogo={brand.assets?.logo||null}/>{error&&<div className="wl80-notice" role="alert">{error}<button onClick={refresh}>Atualizar</button></div>}{loading&&<div className="wl80-notice">Carregando sua carteira…</div>}</>}
   rightPanel={<RightTradePanel/>} bottomPanel={<BottomStatusBar/>}/>
  <ResultToastRenderer/>
  {activePanel==='history'&&<TradeHistory onClose={close} onOpenSummary={()=>setPanel('wallet')}/>}
  {openWallet&&<WalletModal key={activePanel} isOpen initialTab={activePanel==='wallet'?'history':activePanel} initialHistoryKind={activePanel==='wallet'?'ops':'deposit'} onClose={close} onGoProfile={()=>setPanel('profile')} tenantWallet={wallet}/>}
  {activePanel==='profile'&&<ProfileModal isOpen initialTab={profileTab} onClose={close} tenantProfile={tenantProfile}/>}
  {activePanel==='support'&&<SupportModal isOpen onClose={close} tenantMark={<TenantMark brand={brand}/>} tenantSupport={brand.support}/>}
 </div>;
}
export default function TenantTradeV80({brand,domain,account,api,readSession,logout,requestVerify}){
 const nav=useNavigate(),location=useLocation();
 const [resultQueue,setResultQueue]=useState([]);const claimed=useRef(new Set());
 const [state,setState]=useState(empty),[loading,setLoading]=useState(true),[error,setError]=useState(''),[accountType,setAccountType]=useState('DEMO');
 const stateRef=useRef(empty),pending=useRef(false),alive=useRef(true),lastPoll=useRef(0);
 const activePanel=panelNames[location.pathname.slice(1)]?location.pathname.slice(1):null;
 const setPanel=useCallback(p=>nav(p&&panelNames[p]?'/'+p:'/trade',{replace:true}),[nav]);
 const scope=`${domain}:${account.id}`;
 const market=useSharedMarket();
 const [details,setDetails]=useState(null),[profileLoading,setProfileLoading]=useState(true);
 const identityRef=useRef(account);identityRef.current=account;
 const profileCommand=useCallback(async(command,payload={})=>{const r=await api('profile',{session:readSession(),command,payload});if(!validProfile(r.result,identityRef.current,domain))throw Error('Resposta do perfil recusada.');setDetails(r.result);return r.result;},[api,domain]);
 const refreshProfile=useCallback(async()=>{try{await profileCommand('read');setProfileLoading(false);}catch{setProfileLoading(false);setError('Não foi possível carregar o perfil.');}},[profileCommand]);
 useEffect(()=>{void refreshProfile().catch(()=>{});},[refreshProfile]);
 const upsertProfile=useCallback(async(fields)=>{try{await profileCommand('save',fields);return {error:null};}catch(error){return {error};}},[profileCommand]);
 const tenantProfile=useMemo(()=>({requestVerify,uploadAvatar:async blob=>profileCommand('avatar',{avatar:await jpegData(blob)}),changePassword:async(old_password,new_password)=>{try{await api('change_password',{session:readSession(),old_password,new_password});return {error:null};}catch(error){return {error};}}}),[requestVerify,profileCommand,api,domain]);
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
   if(!market.getOpenState(t.symbol).isOpen){setError('Mercado fechado.');return;}
   if(stateRef.current.revision<0){setError('Carregue a carteira antes de operar.');return;}
   const store=useMarketStore.getState();const now=Number(store.getServerNowMs?.()||Date.now());
   // The original panel's timeframe field is the expiration interval; find the subscribed chart feed.
   const chartTf=t.quoteTimeframe;
   const q=chartTf?quoteFor(store,t.symbol,chartTf):null;
   if(!freshQuote(q,now)){setError('Cotação atual indisponível. Aguarde a atualização do gráfico.');return;}
   void run('open',{id:crypto.randomUUID(),symbol:t.symbol,timeframe:chartTf,expiration_label:t.expirationLabel,direction:t.direction,amount:t.amount,price:q.price,expires_ms:t.expirationTime});
 },[run,accountType,market]);
 const resetDemo=useCallback(()=>run('reset'),[run]);
 const auth=useMemo(()=>({tenantDemo:true,user:{id:account.id,email:account.email},profile:{...details?.details,currency:account.currency,country_code:account.country_code,email:account.email,email_verified:account.email_verified,updated_at:details?.updated_at},loading:false,sessionReady:true,profileReady:!profileLoading,profileLoading,isAuthenticated:true,avatarUrl:details?.avatar||null,upsertProfile,refreshProfile,signOut:async()=>{await logout();return {error:null};}}),[account,logout,details,profileLoading,upsertProfile,refreshProfile]);
 const balance=useMemo(()=>({balance:accountType==='DEMO'?Number(state.balance):0,ready:!loading&&state.revision>=0,readyByType:{DEMO:state.revision>=0,REAL:true},balances:{REAL:0,DEMO:Number(state.balance)},realBalance:0,demoBalance:Number(state.balance),resetDemoBalance:resetDemo}),[state,loading,accountType,resetDemo]);
 const acknowledgeResult=useCallback(key=>setResultQueue(q=>q.filter(t=>t.key!==key)),[]);const claimResultSound=useCallback(key=>{if(claimed.current.has(key))return false;claimed.current.add(key);return true;},[]);
 const trades=useMemo(()=>({allActiveTrades:state.active.map(toTrade),activeTrades:accountType==='DEMO'?state.active.map(toTrade):[],trades:accountType==='DEMO'?state.history.map(toTrade):[],maxTrades:3,openTrade,resultQueue,acknowledgeResult,claimResultSound}),[state,accountType,openTrade,resultQueue,acknowledgeResult,claimResultSound]);
 return <TradingAuthContext.Provider value={auth}><AccountContext.Provider value={{accountType,accountReady:true,switchAccount:setAccountType}}><BalanceContext.Provider value={balance}><TradeContext.Provider value={trades}><MarketConfigContext.Provider value={market}><UILoadingProvider><LocaleProvider><PairUIProvider tenantScope={scope}><CandleEngineProvider><ChartViewProvider userId={scope}><IndicatorsProvider><DemoWorkspace brand={brand} scope={scope} account={account} activePanel={activePanel} setPanel={setPanel} state={state} accountType={accountType} error={error} loading={loading} refresh={()=>run('state')} resetDemo={resetDemo} tenantProfile={tenantProfile}/></IndicatorsProvider></ChartViewProvider></CandleEngineProvider></PairUIProvider></LocaleProvider></UILoadingProvider></MarketConfigContext.Provider></TradeContext.Provider></BalanceContext.Provider></AccountContext.Provider></TradingAuthContext.Provider>;
}
