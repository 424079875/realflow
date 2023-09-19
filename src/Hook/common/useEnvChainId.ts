import {useMemo} from "react";
import useEnv from "./useEnv";

const useEnvChainId = () => {
  const env = useEnv();
  return useMemo(() => (env === "dev" ? 123456 : 20201022), [env]);
};

export default useEnvChainId;
