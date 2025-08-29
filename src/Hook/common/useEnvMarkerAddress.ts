import {useMemo} from "react";
import useEnv from "./useEnv";
const mainAddress = import.meta.env.VITE_MARKER_MAINNET_ADDRESS;
const testAddress = import.meta.env.VITE_MARKER_TESTNET_ADDRESS;
const useEnvMarkerAddress = () => {
  const env = useEnv();
  return useMemo(() => (env === "dev" ? testAddress : mainAddress), [env]);
};

export default useEnvMarkerAddress;
