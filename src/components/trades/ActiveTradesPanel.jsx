// src/components/trading/ActiveTradesPanel/ActiveTradesPanel.jsx
import React, { useEffect, useState } from "react";
import styles from "./ActiveTradesPanel.module.css";
import { useTrade } from "../../context/TradeContext";
import { useTradingAuth } from "@/context/TradingAuthContext";
import { formatCurrency, normalizeCurrency } from "@/utils/currency";
import { useMarketStore } from "../../stores/market.store";
// ✅ i18n
import { useTranslation } from "react-i18next";

// Resultado somente visual: não modifica o settlement nem o saldo.
function validNumber(value) {
  if (value == null || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function getPairKey(trade) {
  const symbol = String(trade.symbol ?? trade.asset ?? "")
    .replace("/", "").toUpperCase().trim();
  const tf = String(trade.timeframe || trade.expirationLabel || "M1")
    .toUpperCase().trim();
  const timeframe = ["M1", "M5", "M15", "M30", "H1"].includes(tf) ? tf : "M1";
  return `${symbol}|${timeframe}`;
}

function readMarketPrice(pair) {
  const candles = pair?.candles;
  const lastClosed = Array.isArray(candles) && candles.length
    ? candles[candles.length - 1] : null;
  // Mesma prioridade de cotação do TradeContext.
  return validNumber(pair?.liveCandle?.close)
    ?? validNumber(pair?.lastTick?.bid ?? pair?.lastTick?.price ?? pair?.lastTick?.close)
    ?? validNumber(lastClosed?.close);
}

function projectTrade(trade, pair) {
  const open = validNumber(trade.openPrice ?? trade.entryPrice ?? trade.price ?? trade.open);
  const current = readMarketPrice(pair);
  const amount = validNumber(trade.amount);
  const payout = validNumber(trade.payout ?? 0.85);
  if (open == null || current == null || amount == null || amount <= 0 || payout == null) return null;

  const direction = String(trade.direction || "").toUpperCase();
  if (direction !== "CALL" && direction !== "PUT") return null;
  const isWin = direction === "CALL" ? current > open : current < open;
  // Empate é LOSS, conforme a regra da plataforma.
  return isWin ? amount * payout : -amount;
}

function formatProjected(value, currency, locale) {
  if (value == null) return "—";
  const sign = value < 0 ? "−" : "+";
  return `${sign}${formatCurrency(Math.abs(value), currency, locale)}`;
}

function TradeProjectedAmount({ trade, profileCurrency, profileLocale }) {
  const pairKey = getPairKey(trade);
  // O seletor retorna um número: só renderiza novamente se o resultado mudar.
  const projected = useMarketStore((state) => projectTrade(trade, state.pairs?.[pairKey]));
  const resultClass = projected == null ? "" : projected < 0 ? styles.amountLoss : styles.amountWin;

  return (
    <span className={`${styles.amount} ${resultClass}`}>
      {formatProjected(projected, profileCurrency, profileLocale)}
    </span>
  );
}

const ActiveTradesPanel = () => {
  // ✅ Hook i18n
  const { t } = useTranslation("activeTradesPanel");
  
  const { activeTrades } = useTrade();
  // Mesma origem e formatação monetária utilizadas pelo Header.
  const { profile } = useTradingAuth();
  const profileCurrency = normalizeCurrency(profile?.currency, "BRL");
  const profileLocale = profile?.locale || undefined;
  const getServerNowMs = useMarketStore((state) => state.getServerNowMs);

  const readNowMs = () => {
    try {
      const now = Number(getServerNowMs?.());
      if (Number.isFinite(now) && now > 0) return now;
    } catch {}
    return Date.now();
  };

  // ms atual (usado para calcular secondsLeft)
  const [nowMs, setNowMs] = useState(() => readNowMs());

  useEffect(() => {
    let timeoutId = null;
    let intervalId = null;

    const start = () => {
      // alinha no próximo "virar de segundo"
      const now = readNowMs();
      const msToNextSecond = 1000 - (now % 1000);

      timeoutId = setTimeout(() => {
        // bate exatamente na virada
        setNowMs(readNowMs());

        // e mantém alinhado
        intervalId = setInterval(() => {
          setNowMs(readNowMs());
        }, 1000);
      }, msToNextSecond);
    };

    start();

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [getServerNowMs]);

  // ✅ Se não houver trades ativos, NÃO renderiza nada
  if (!activeTrades || activeTrades.length === 0) {
    return null;
  }

  return (
    <div className={styles.panel}>
      <div className={styles.header}>{t("header")}</div>

      <div className={styles.tradeList}>
        {activeTrades.map((trade) => {
          const expMs = Number(trade.expirationTime);

          // ✅ secondsLeft calculado com base no ms real, arredondando pra cima
          const secondsLeft = Number.isFinite(expMs)
            ? Math.max(0, Math.ceil((expMs - nowMs) / 1000))
            : 0;

          let timeLabel;

          if (secondsLeft >= 60) {
            const minutes = Math.floor(secondsLeft / 60);
            const seconds = secondsLeft % 60;
            // ✅ Formatação de tempo traduzida com interpolação
            timeLabel = t("time.minutes_seconds", { 
              minutes: String(minutes).padStart(2, "0"), 
              seconds: String(seconds).padStart(2, "0") 
            });
          } else {
            // ✅ Formatação de segundos traduzida com interpolação
            timeLabel = t("time.seconds", { count: secondsLeft });
          }

          return (
            <div
              key={trade.id}
              className={`${styles.tradeCard} ${styles[trade.direction.toLowerCase()]}`}
            >
              <div className={styles.left}>
                <span className={styles.direction}>{trade.symbol || trade.asset || trade.direction}</span>
                <TradeProjectedAmount trade={trade} profileCurrency={profileCurrency} profileLocale={profileLocale} />
              </div>

              <div className={styles.center}>
                <span className={styles.expiration}>{trade.expirationLabel}</span>
              </div>

              <div className={styles.right}>
                <span className={styles.timer}>{timeLabel}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ActiveTradesPanel;
