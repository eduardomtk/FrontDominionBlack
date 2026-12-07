// Compatibility export for the existing authentication screens.
import {localizeUiMessage} from "../i18n/uiMessageV165.js";

export function supabaseErrorToUserMessage(error, locale="pt-BR") {
 if(!error)return null;
 return localizeUiMessage(error,{locale,safeFallback:true});
}
