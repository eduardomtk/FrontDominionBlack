import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useMarketStore } from "../stores/market.store";
import { BACKGROUND_LIMIT_MS, maySuspendFeed, isFreshTick, requiresReload } from "./marketRecoveryPolicy.mjs";
const RESYNC_TIMEOUT_MS = 12000;
const WATCHDOG_MS = 1000;

function marketClient() {
  return useMarketStore.getState().wsManager?.client;
}

// A newly received tick alone is not sufficient: reject a replayed/stale quote.
function freshAfterResume(key, baseline) {
  const state = useMarketStore.getState();
  const pair = state.pairs?.[key];
  const tick = pair?.lastTick;
  return tick !== baseline && isFreshTick(tick, Date.now());
}

export function useTradingInactivity(options) {
  const latest = useRef(options);
  latest.current = options;
  const [status, setStatus] = useState("ready");
  const statusRef = useRef("ready");
  const hiddenAt = useRef(null);
  const suspended = useRef(false);
  const sync = useRef(null);

  useEffect(() => {
    let lastHeartbeat = Date.now();
    let disposed = false;
    const transition = (next) => {
      statusRef.current = next;
      if (!disposed) setStatus(next);
    };
    const hasWork = () => !maySuspendFeed(latest.current.activeCount, latest.current.pending);
    const keyFor = () => latest.current.symbol && latest.current.timeframe
      ? latest.current.symbol + "|" + latest.current.timeframe : "";
    const resumeFeed = () => {
      try { marketClient()?.resume(); } catch (e) { console.warn("[MarketRecovery] resume failed", e); }
      suspended.current = false;
    };
    const refresh = () => {
      // White-label financial reads already refresh on visibility/focus.
      // Legacy balance has an explicit read-only reload method.
      const current = latest.current;
      if (current.pending) return;
      for (const [fn, args] of [[current.reload, []], [current.loadTradeHistory, [current.accountType]], ...(!hasWork() ? [[current.loadOpenTrades, [current.accountType]]] : [])]) {
        try { Promise.resolve(fn?.(...args)).catch(() => {}); } catch {}
      }
    };
    const suspendFeed = () => {
      if (hasWork() || suspended.current) return;
      const client = marketClient();
      if (!client) return;
      try { client.suspend(); suspended.current = true; } catch {}
    };
    const startSync = () => {
      const key = keyFor();
      sync.current = { key, baseline: useMarketStore.getState().pairs?.[key]?.lastTick, at: Date.now() };
      transition("syncing");
      resumeFeed();
      refresh();
    };
    const onHidden = () => {
      if (hiddenAt.current === null) hiddenAt.current = Date.now();
      sync.current = null;
      if (statusRef.current !== "reload") transition("hidden");
    };
    const onVisible = () => {
      if (document.hidden) { onHidden(); return; }
      if (hiddenAt.current === null) return;
      const elapsed = Math.max(0, Date.now() - hiddenAt.current);
      hiddenAt.current = null;
      lastHeartbeat = Date.now();
      if (requiresReload(elapsed) || statusRef.current === "reload") {
        transition("reload");
        if (hasWork()) resumeFeed();
        else suspendFeed();
        refresh();
      } else {
        startSync();
      }
    };
    const check = () => {
      const now = Date.now();
      const delay = now - lastHeartbeat;
      lastHeartbeat = now;
      if (document.hidden) {
        onHidden();
        if (hasWork()) {
          if (suspended.current) resumeFeed();
        } else if (requiresReload(now - hiddenAt.current)) {
          suspendFeed();
        }
        return;
      }
      if (hiddenAt.current !== null) { onVisible(); return; }
      // Timers may be delayed during OS sleep even if the document was visible.
      if (delay >= BACKGROUND_LIMIT_MS && statusRef.current !== "reload") {
        transition("reload");
        if (hasWork()) resumeFeed();
        else suspendFeed();
        refresh();
        return;
      }
      if (delay >= 15000 && statusRef.current === "ready") { startSync(); return; }
      if (statusRef.current === "reload" && hasWork() && suspended.current) resumeFeed();
      if (statusRef.current !== "syncing" || !sync.current) return;
      if (!latest.current.isMarketOpen) {
        sync.current = null; transition("ready"); return;
      }
      const key = keyFor();
      if (key !== sync.current.key) {
        sync.current = { key, baseline: useMarketStore.getState().pairs?.[key]?.lastTick, at: now };
        resumeFeed();
        return;
      }
      if (freshAfterResume(key, sync.current.baseline)) {
        sync.current = null; transition("ready");
      } else if (now - sync.current.at >= RESYNC_TIMEOUT_MS) {
        sync.current = null; transition("reload");
      }
    };
    const onPageShow = (event) => {
      if (event.persisted && !document.hidden && hiddenAt.current === null && statusRef.current !== "reload") startSync();
      else onVisible();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("focus", onVisible);
    const timer = window.setInterval(check, WATCHDOG_MS);
    if (document.hidden) onHidden();
    return () => {
      disposed = true;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("focus", onVisible);
      if (suspended.current) resumeFeed();
      hiddenAt.current = null;
      sync.current = null;
      statusRef.current = "ready";
    };
  }, []);

  return {
    status,
    blocked: status !== "ready",
    canTrade: () => !document.hidden && statusRef.current === "ready",
    canReload: maySuspendFeed(options.activeCount, options.pending),
    reloadPage: () => {
      if (maySuspendFeed(latest.current.activeCount, latest.current.pending)) window.location.reload();
    },
  };
}

export function TradingRecoveryOverlay({ recovery }) {
  const button = useRef(null);
  useEffect(() => {
    if (recovery.status === "reload" && recovery.canReload) button.current?.focus();
  }, [recovery.status, recovery.canReload]);
  if (recovery.status === "syncing") {
    return createPortal(<div role="status" style={{position:"fixed",bottom:24,left:"50%",transform:"translateX(-50%)",zIndex:2147483000,padding:"12px 20px",borderRadius:10,background:"var(--wl-surface, #18212e)",color:"var(--wl-text, #fff)",boxShadow:"0 8px 32px #0008"}}>Atualizando dados do mercado...</div>, document.body);
  }
  if (recovery.status !== "reload") return null;
  return createPortal(
    <div role="presentation" style={{position:"fixed",inset:0,zIndex:2147483000,background:"#02060be8",display:"grid",placeItems:"center",padding:20}}>
      <section role="alertdialog" aria-modal="true" aria-labelledby="market-recovery-title" aria-describedby="market-recovery-description" style={{width:"min(100%, 420px)",boxSizing:"border-box",background:"var(--wl-surface, #101722)",color:"var(--wl-text, #fff)",border:"1px solid var(--wl-border, #293648)",borderRadius:16,padding:30,textAlign:"center",boxShadow:"0 20px 80px #0008"}}>
        <div aria-hidden="true" style={{fontSize:38,color:"var(--wl-accent, #04c88d)",lineHeight:1}}>↻</div>
        <h2 id="market-recovery-title" style={{fontSize:21,margin:"18px 0 10px"}}>Atualização necessária</h2>
        <p id="market-recovery-description" style={{fontSize:14,lineHeight:1.6,color:"var(--wl-muted, #a5afbd)",margin:"0 0 22px"}}>Você esteve ausente ou a conexão perdeu a sincronização. Atualize a página para continuar com os dados mais recentes do mercado.</p>
        {!recovery.canReload && <p role="status" style={{fontSize:13,margin:"0 0 16px"}}>Aguarde a conclusão das operações e solicitações em andamento antes de recarregar.</p>}
        <button ref={button} type="button" disabled={!recovery.canReload} onClick={recovery.reloadPage} style={{width:"100%",padding:"13px 16px",border:0,borderRadius:8,background:"var(--wl-accent, #04c88d)",color:"var(--wl-on-primary, #081411)",fontWeight:700,fontSize:14,cursor:recovery.canReload?"pointer":"not-allowed",opacity:recovery.canReload?1:.5}}>Recarregar página</button>
      </section>
    </div>,document.body);
}
