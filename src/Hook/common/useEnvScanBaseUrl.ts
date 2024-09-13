import {useMemo} from "react";
import useEnv from "./useEnv";
import {chainInfo} from "@/utils/constants/global";

const useEnvScanBaseUrl = () => {
  const env = useEnv();
  return useMemo(() => {
    return env === "dev" ? chainInfo["20240727"].scan : chainInfo["20201022"].scan;
  }, [env]);
};

export default useEnvScanBaseUrl;
