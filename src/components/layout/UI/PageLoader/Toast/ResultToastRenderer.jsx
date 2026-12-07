import {useTranslation} from "react-i18next";
import { useEffect } from "react";
import { useTrade } from "../../../../../context/TradeContext";
import Toast from "./Toast";
import { useTradingAuth } from "@/context/TradingAuthContext";
import { formatCurrency, normalizeCurrency } from "@/utils/currency";
import SoundManager from "../../../../../sound/SoundManager";

export default function ResultToastRenderer() {
  const {t}=useTranslation("wallet");
  const { resultQueue, acknowledgeResult, claimResultSound } = useTrade();
  const { profile } = useTradingAuth();
  const accountCurrency = normalizeCurrency(profile?.currency, "BRL");
  const accountLocale = profile?.locale || undefined;

  // Exibe somente o primeiro resultado; os demais aguardam na fila do contexto.
  const entry = resultQueue?.[0] ?? null;
  const resultKey = entry?.key;
  const result = entry?.result;
  const isWin = result?.result === "WIN";

  useEffect(() => {
    if (!resultKey || !claimResultSound(resultKey)) return;
    // Uma reprodução por resultado. SoundManager mantém mute, volume e unlock.
    try {
      isWin ? SoundManager.playWin() : SoundManager.playLoss();
    } catch (_) {}
  }, [resultKey, isWin, claimResultSound]);

  if (!entry || !result) return null;

  // LOSS pode ter profit=0 no motor. A perda exibida é o valor investido.
  const stake = Number(result.amount ?? NaN);
  const value = isWin
    ? Number(result.profit ?? 0)
    : Number.isFinite(stake) ? stake : Number(result.profit ?? 0);
  const duration = isWin ? 4000 : 1600;

  return (
    <Toast
      key={resultKey}
      type={isWin ? "win" : "loss"}
      message={t(isWin ? "status.ops.win" : "status.ops.loss")}
      subMessage={`${isWin ? "+" : "-"} ${formatCurrency(Math.abs(value), accountCurrency, accountLocale)}`}
      duration={duration}
      onClose={() => acknowledgeResult(resultKey)}
    />
  );
}
