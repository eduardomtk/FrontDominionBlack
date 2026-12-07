import i18next from "i18next";
import {getLocale} from "./locale.js";
import {uiV165Bundle} from "./bundles/uiV165.js";
import {alertsV165Bundle} from "./bundles/alertsV165.js";

// Use the same registered translations before and after i18next starts.
export function earlyUi(key, locale=getLocale(), options={}){
 const value=alertsV165Bundle[locale]?.uiV165?.[key]??uiV165Bundle[locale]?.uiV165?.[key]??alertsV165Bundle["en-US"]?.uiV165?.[key]??uiV165Bundle["en-US"]?.uiV165?.[key]??key;
 return String(value).replace(/\{\{(\w+)\}\}/g,(match,name)=>Object.hasOwn(options,name)?String(options[name]):match);
}
export function uiText(key,options={},locale=i18next.resolvedLanguage||i18next.language||getLocale()){
 return i18next.isInitialized?i18next.t("uiV165:"+key,{...options,lng:locale}):earlyUi(key,locale,options);
}
const normalize=value=>String(value??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim().toLowerCase();
const patterns=[
 [/solicitacao google nao encontrada|invalid pkce verifier/,"google_failed"],
 [/conta google ainda nao cadastrada|google account.*not registered/,"google_unlinked"],
 [/este e-mail ja possui conta|email already has an account/,"account_password"],
 [/termos foram atualizados|terms have changed/,"terms_changed"],
 [/autorizacao.*google.*cancelada|google.*authori[sz]ation.*cancel/,"google_cancel"],
 [/google indisponivel|google.*currently unavailable/,"google_unavailable"],
 [/nao foi possivel entrar com o google|retorno google invalido|identidade google invalida|identidade google nao confirmada|google nao autorizou|falha interna da autenticacao google|endereco google invalido|solicitacao google invalida/,"google_failed"],
 [/nao foi possivel restaurar a sessao/,"session_restore"],
 [/sessao.*(?:invalida|encerrada|recusada|indisponivel|alterada)|resposta da sessao invalida|invalid session/,"session_invalid"],
 [/mercado fechado/,"market_closed"],
 [/cotacao atual indisponivel/,"quote_unavailable"],
 [/nao foi possivel (?:consultar|confirmar|carregar) a carteira/,"wallet_load"],
 [/nao foi possivel consultar os limites atuais|falha ao carregar limites/,"wallet_limit"],
 [/voce ja possui um bonus ativo/,"bonus_active"],
 [/codigo (?:promocional )?invalido|bonus invalido/,"bonus_invalid"],
 [/valor alterado.*aplique o codigo/,"bonus_reapply"],
 [/nao foi possivel criar o pix/,"deposit_create"],
 [/falha ao consultar o pagamento|nao foi possivel consultar o pagamento/,"payment_check"],
 [/existe uma solicitacao pendente/,"pending_request"],
 [/nao foi possivel (?:consultar as etapas de|atualizar a|consultar a) verificacao/,"kyc_load"],
 [/imagem maior que 1 mb/,"kyc_image"],
 [/invalid login credentials|e-mail ou senha invalidos|credenciais invalidas/,"login:invalid_credentials"],
 [/email not confirmed|e-mail ainda nao foi confirmado/,"email_unconfirmed"],
 [/user already registered|e-mail ja esta cadastrado/,"email_exists"],
 [/signup is disabled|cadastro desativado/,"signup_disabled"],
 [/use no minimo 12 caracteres|use pelo menos 12 caracteres/,"password_bounds"],
 [/cadastro em andamento/,"signup_busy"],
 [/confirme a maioridade|aceite os termos para continuar/,"adult_terms"],
 [/password should be at least/,"resetPassword:messages.password_min_length"],
 [/token has expired|invalid or expired|link invalido|link expirado/,"invalid_link"],
 [/too many requests|email rate limit exceeded|muitas tentativas|limite de envio atingido/,"rate_limit"],
 [/network|failed to fetch|falha de conexao|load failed|aborterror|timeout/,"network_error"]
];
export function localizeUiMessage(value,{locale=i18next.resolvedLanguage||i18next.language||getLocale(),safeFallback=false}={}){
 const raw=typeof value==="string"?value:String(value?.message||value?.error_description||value?.error||"");
 if(!raw)return safeFallback?i18next.t("common:error_generic",{lng:locale}):"";
 const normalized=normalize(raw);
 const bonusMinimum=raw.match(/^Depósito mínimo para este bônus é (.+)\.$/i);
 if(bonusMinimum)return uiText("bonus_min",{amount:bonusMinimum[1]},locale);
 for(const [pattern,key] of patterns){
  if(pattern.test(normalized))return key.includes(":")?i18next.t(key,{lng:locale}):uiText(key,{},locale);
 }
 return safeFallback?i18next.t("common:error_generic",{lng:locale}):raw;
}
