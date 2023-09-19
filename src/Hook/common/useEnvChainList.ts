import {useMemo} from "react";
import useEnv from "./useEnv";
import {chainInfo} from "@/utils/constants/global";
interface IChainInfo {
  name: string;
  chainId: number;
  icon: string;
  symbol: string;
}
const useEnvChainList = () => {
  const env = useEnv();
  return useMemo(() => {
    const chanList: IChainInfo[] = [];
    if (env === "prod") {
      chanList.push(chainInfo["20201022"]);
    }
    chanList.push(chainInfo["123456"]);
    return chanList;
  }, [env]);
};

export default useEnvChainList;
