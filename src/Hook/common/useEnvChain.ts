import {useMemo} from "react";
import useEnv from "./useEnv";
import {chainInfo} from "@/utils/constants/global";
const useEnvChain = () => {
  const env = useEnv();
  const envChain = useMemo(() => {
    return env === "prod" ? chainInfo["20201022"] : chainInfo["20240727"];
  }, [env]);
  return envChain;
};

export default useEnvChain;
