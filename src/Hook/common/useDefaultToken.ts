import {useEffect, useState} from "react";
import {chainInfo} from "@/utils/constants/global";
import {IListItem} from "@/feature/Modal/ListItem";
import {fetchBalance} from "wagmi/actions";
import {formateTwoDecimal} from "@/utils/formate/formateNumber";

const useDefaultToken = (address: string) => {
  const [info, setInfo] = useState<IListItem>({
    avatar: chainInfo.icon,
    label: chainInfo.symbol,
    desc: chainInfo.name,
    value: chainInfo.weth,
    balance: undefined,
  });
  useEffect(() => {
    const getBalance = async () => {
      const res = await fetchBalance({
        address: address as `0x${string}`,
        chainId: chainInfo.chainId,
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
