import View from "./LoginPageView.jsx";
import {useTradingAuth} from "../context/TradingAuthContext";
import {securityTrack} from "@/services/securityTrack";
export default function LoginPage(){const auth=useTradingAuth();return <View auth={auth} track={securityTrack}/>;}
