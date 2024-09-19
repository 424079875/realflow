import {useEffect, useMemo, useState} from "react";
import Erc20List from "./Erc20List";
import getTokenList from "@/web3/methods/getTokenList";
import {ResultItem} from "@/type/dao/token";
import {formatEther} from "viem";
import {useTranslation} from "react-i18next";

const TokenTab = ({timelockAddress}: {timelockAddress: string}) => {
  const [tokenList, setTokenList] = useState<ResultItem[]>([]);
  const {t} = useTranslation();
  useEffect(() => {
    const getTokens = async () => {
      const list = await getTokenList(timelockAddress);
      const newList = list.map((item) => {
        return {
          ...item,
          balance:
            item.type === "ERC-20" ? formatEther(item.balance as unknown as bigint) : item.balance,
        };
      });
      setTokenList(newList);
    };
    if (timelockAddress) {
      getTokens();
    }
  }, [timelockAddress]);
  const erc20List = useMemo(() => {
    return tokenList.filter((item) => item.type === "ERC-20");
  }, [tokenList]);
  return (
    <div className="bg-nav-bg rounded-xl p-5">
      <div className="font-semibold pb-6">{t("dao.tokens")}</div>
      <Erc20List list={erc20List} />
    </div>
  );
};

export default TokenTab;
