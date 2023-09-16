import {useMemo} from "react";
import useEnv from "./useEnv";
const mainnetScan = import.meta.env.VITE_SCAN_BASE_URL;
const testnetScan = import.meta.env.VITE_SCAN_TESTNET_BASE_URL;
const useEnvScanUrl = () => {
  const env = useEnv();
  return useMemo(() => (env === "prod" ? mainnetScan : testnetScan), [env]);
};

export default useEnvScanUrl;
