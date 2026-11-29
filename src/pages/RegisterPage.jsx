import View from "./RegisterPageView.jsx";
import {useTradingAuth} from "../context/TradingAuthContext";
import {useLocale} from "@/context/LocaleContext";
export default function RegisterPage(){const auth=useTradingAuth();const {setLocale}=useLocale();return <View auth={auth} setLocale={setLocale}/>;}
