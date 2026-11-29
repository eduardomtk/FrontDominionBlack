import View from "./ResetPasswordPageView.jsx";
import {useTradingAuth} from "../context/TradingAuthContext";
import {supabase} from "../services/supabaseClient";
const recoveryReady=async()=>Boolean((await supabase.auth.getSession()).data?.session);
export default function ResetPasswordPage(){const auth=useTradingAuth();return <View auth={auth} recoveryReady={recoveryReady}/>;}
