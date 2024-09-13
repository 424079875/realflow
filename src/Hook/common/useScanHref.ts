import {useMemo} from "react";
import useEnv from "./useEnv";
import {chainInfo} from "@/utils/constants/global";

const useScanHref = () => {
  const env = useEnv();
  return useMemo(
    () => (env === "dev" ? chainInfo["20240727"].scan : chainInfo["20201022"].scan),
    [env],
  );
};

export default useScanHref;
