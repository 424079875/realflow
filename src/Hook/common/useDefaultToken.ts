import {useEffect, useState} from "react";
import useEnv from "./useEnv";
import {chainInfo} from "@/utils/constants/global";
import {IListItem} from "@/feature/Modal/ListItem";
import {fetchBalance} from "wagmi/actions";
import {formateTwoDecimal} from "@/utils/formate/formateNumber";

const useDefaultToken = (address: string) => {
  const env = useEnv();
  const envChainInfo = env === "dev" ? chainInfo["20240727"] : chainInfo["20201022"];
  const [info, setInfo] = useState<IListItem>({
    avatar: envChainInfo.icon,
    label: envChainInfo.symbol,
    desc: envChainInfo.name,
    value: envChainInfo.weth,
    balance: "0",
  });
  useEffect(() => {
    const getBalance = async () => {
      const res = await fetchBalance({
        address: address as `0x${string}`,
        chainId: envChainInfo.chainId,
      });
      //console.log("res", res);
      setInfo({
        ...info,
        balance: formateTwoDecimal(res.formatted),
      });
    };
    if (address) {
      getBalance();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [address]);
  return {
    info,
  };
};

export default useDefaultToken;
