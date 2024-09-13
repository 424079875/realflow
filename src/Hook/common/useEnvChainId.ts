import {useMemo} from "react";
import useEnv from "./useEnv";
import {chainInfo} from "@/utils/constants/global";

const useEnvChainId = () => {
  const env = useEnv();
  const envChainId = useMemo(() => {
    return env === "prod" ? chainInfo["20201022"].chainId : chainInfo["20240727"].chainId;
  }, [env]);
  return envChainId;
};

export default useEnvChainId;
