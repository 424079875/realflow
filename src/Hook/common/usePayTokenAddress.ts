import {useMemo} from "react";
import useEnv from "./useEnv";
const mainAddress = import.meta.env.VITE_PAY_MAINNET_TONE;
const testAddress = import.meta.env.VITE_PAY_TESTNET_TONE;
const usePayTokenAddress = () => {
  const env = useEnv();
  return useMemo(() => (env === "dev" ? testAddress : mainAddress), [env]);
};

export default usePayTokenAddress;
