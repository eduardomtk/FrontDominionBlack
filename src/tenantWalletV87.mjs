// Dados do servidor, nunca derivados de saldo demo. Não autoriza movimentações.
function cents(value) {
  if (!(typeof value === "number" || typeof value === "string" && /^\d+(?:\.\d{1,2})?$/.test(value))) return null;
  const n = Number(value), c = Math.round(n * 100);
  return Number.isFinite(n) && n >= 0 && Number.isSafeInteger(c) && Math.abs(n * 100 - c) < 0.00001 ? c : null;
}
export function tenantWithdrawalView(wallet, currency) {
  if (!wallet || !["BRL", "USD", "EUR"].includes(currency) || wallet.currency !== currency) return null;
  const total = cents(wallet.balance), cash = cents(wallet.cash), bonus = cents(wallet.bonus);
  if (total === null || cash === null || bonus === null || total !== cash + bonus) return null;
  return {ok:true, cash:cash / 100, bonus:bonus / 100, locked_cash:0, withdrawable_cash:0, financial_enabled:false};
}
export function tenantKycRow(response, userId) {
  if (!response || !userId || response.user_id !== userId || typeof response.enabled !== "boolean") throw Error("Resposta de verificação inválida.");
  if (response.row === null) return null;
  if (!response.row || !["pending", "approved", "rejected", "resubmit_required"].includes(response.row.status)) throw Error("Status de verificação inválido.");
  return response.row;
}
