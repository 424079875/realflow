import {useMemo} from "react";
import useEnv from "./useEnv";
const mainAddress = import.meta.env.VITE_FACTORY_MAINNET_ADDRESS;
const testAddress = import.meta.env.VITE_FACTORY_TESTNET_ADDRESS;
const useEnvFactoryAddress = () => {
  const env = useEnv();
  return useMemo(() => (env === "dev" ? testAddress : mainAddress), [env]);
};

export default useEnvFactoryAddress;
