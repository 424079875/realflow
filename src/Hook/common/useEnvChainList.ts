import {useEffect, useMemo} from "react";
import useEnv from "./useEnv";
import {chainInfo} from "@/utils/constants/global";
import {useAppDispatch} from "@/store/hook";
import {setNetwork} from "@/store/module/create";
const useEnvChainList = () => {
  const env = useEnv();
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(setNetwork(env === "prod" ? 20201022 : 20240727));
  }, [env, dispatch]);
  const envChainList = useMemo(() => {
    return env === "prod" ? chainInfo["20201022"] : chainInfo["20240727"];
  }, [env]);
  return {
    envChainList: [envChainList],
  };
};

export default useEnvChainList;
