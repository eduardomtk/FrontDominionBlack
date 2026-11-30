// V10.0 RC1: only authenticated read-model responses; never enables money movement.
export const modules = Object.freeze(['deposits','withdrawals','bonuses','trades','affiliates','commissions']);
export function validateReadModel(value,{tenantId,domain,userId=null,mode}) {
  if (!value || value.version !== '10.0-rc1' || value.tenant_id !== tenantId || value.domain !== domain || value.user_id !== userId || value.mode !== mode || value.financial_enabled !== false || !value.counts) throw Error('Resposta de escopo inválida.');
  if (!modules.every(k=>Number.isSafeInteger(value.counts[k]) && value.counts[k]>=0)) throw Error('Indicadores inválidos.');
  if (mode==='customer') for(const k of ['deposits','withdrawals','bonuses','trades']) {
    if (!Array.isArray(value[k]) || value[k].length>20 || value[k].some(x=>!x || typeof x.id!=='string' || !['BRL','USD','EUR'].includes(x.currency) || !['number','string'].includes(typeof x.amount) || !Number.isFinite(Number(x.amount)) || Number(x.amount)<=0 || typeof x.status!=='string')) throw Error('Histórico inválido.');
  }
  if(mode==='customer'&&(!Array.isArray(value.adjustments)||value.adjustments.length>20||value.adjustments.some(x=>!x||typeof x.id!=='string'||!['BRL','USD','EUR'].includes(x.currency)||!['number','string'].includes(typeof x.amount)||!Number.isFinite(Number(x.amount))||!(x.status==='admin_credit'&&Number(x.amount)>0||x.status==='admin_debit'&&Number(x.amount)<0))))throw Error('Histórico de ajustes inválido.');
  return value;
}
