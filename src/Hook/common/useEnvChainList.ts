import {useEffect} from "react";
import useEnv from "./useEnv";
import {chainInfo} from "@/utils/constants/global";
import {useAppDispatch} from "@/store/hook";
import {setNetwork} from "@/store/module/create";
const useEnvChainList = () => {
  const env = useEnv();
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(
      setNetwork(
        parseInt(
          env === "prod"
            ? import.meta.env.VITE_MAINNET_CHAIN_ID
            : import.meta.env.VITE_TESTNET_CHAIN_ID,
        ),
      ),
    );
  }, [env, dispatch]);

  return {
    envChainList: [chainInfo],
  };
};

export default useEnvChainList;
