import {useEffect, useState} from "react";
import useDefaultToken from "./useDefaultToken";
import {useAccount} from "wagmi";
import {fetchBalance} from "@wagmi/core";
import {formateTwoDecimal} from "@/utils/formate/formateNumber";
import { chainInfo } from "@/utils/constants/global";

const useGetBalance = (tokenAddress: string) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const envChainId = chainInfo.chainId;
  const {address} = useAccount();
  const {info: defaultToken} = useDefaultToken(address as unknown as `0x${string}`);
  const [balance, setBalance] = useState<string>("0");
  const isMainToken = defaultToken.value === tokenAddress;
  //console.log(defaultToken.value === tokenAddress);
  useEffect(() => {
    const getBalance = async () => {
      setIsLoading(true);
      let balanceTemp = "0";
      if (isMainToken) {
        const balanceResult = await fetchBalance({
          address: address as `0x${string}`,
          chainId: envChainId,
        });
        balanceTemp = balanceResult.formatted;
      } else {
        const balanceResult = await fetchBalance({
          address: address as `0x${string}`,
          token: tokenAddress as `0x${string}`,
          chainId: envChainId,
        });
        balanceTemp = balanceResult.formatted;
      }
      //console.log("balanceTemp", balanceTemp);
      setBalance(formateTwoDecimal(balanceTemp));
      setIsLoading(false);
    };
    if (address) {
      getBalance();
    }
  }, [address, tokenAddress, envChainId, isMainToken]);

  return {
    isLoading,
    balance,
  };
};

export default useGetBalance;
