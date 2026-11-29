import View from "./ForgotPasswordPageView.jsx";
import {useTradingAuth} from "../context/TradingAuthContext";
export default function ForgotPasswordPage(){const auth=useTradingAuth();return <View auth={auth}/>;}
