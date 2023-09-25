import {useMemo} from "react";
import useEnv from "./useEnv";
import {chainInfo} from "@/utils/constants/global";
const useEnvChainList = () => {
  const env = useEnv();
  return useMemo(() => {
    if (env === "prod") {
      [chainInfo["20201022"]];
    }
    return [chainInfo["123456"]];
  }, [env]);
};

export default useEnvChainList;
