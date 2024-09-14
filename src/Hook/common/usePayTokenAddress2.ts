import {useEffect, useState} from "react";
import {readContract} from "@wagmi/core";
import useEnvFactoryAddress from "./useEnvFactoryAddress";
import {FactotyAbi} from "@/utils/constants/assets";
import { chainInfo } from "@/utils/constants/global";
const usePayTokenAddress2 = () => {
  const envChainId = chainInfo.chainId;
  const [payAddress, setPayAddress] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const factoryAddress = useEnvFactoryAddress();
  useEffect(() => {
    const getContract = async () => {
      setLoading(true);
      const payAddress = (await readContract({
        address: factoryAddress as `0x${string}`,
        abi: FactotyAbi,
        chainId: envChainId,
        functionName: "token",
      })) as string;
      setPayAddress(payAddress);
      setLoading(false);
    };
    getContract();
  }, [factoryAddress, envChainId]);
  return {
    payAddress,
    loading,
  };
};

export default usePayTokenAddress2;
