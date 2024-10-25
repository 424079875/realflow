import {useEffect, useMemo, useState} from "react";
import Erc20List from "./Erc20List";
import getTokenList from "@/web3/methods/getTokenList";
import {ResultItem} from "@/type/dao/token";
import {formatEther} from "viem";
import {useTranslation} from "react-i18next";
import useDefaultToken from "@/Hook/common/useDefaultToken";
import {IListItem} from "@/feature/Modal/ListItem";
import Loading from "@/components/library/Loading";

const TokenTab = ({timelockAddress}: {timelockAddress: string}) => {
  const {info} = useDefaultToken(timelockAddress);
  const toResultItemType = (item: IListItem) => {
    return {
      decimals: "18",
      balance: item.balance ?? undefined,
      contractAddress: item.value,
      name: item.desc,
      symbol: item.label,
      type: "ERC-20",
    } as ResultItem;
  };
  const [tokenList, setTokenList] = useState<ResultItem[]>([toResultItemType(info)]);
  const [loadingList, setLoadingList] = useState<boolean>(true);
  const {t} = useTranslation();
  useEffect(() => {
    setLoadingList(true);
  }, []);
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
      setTokenList([toResultItemType(info), ...newList]);
      setLoadingList(false);
    };
    if (timelockAddress) {
      getTokens();
    }
  }, [info, timelockAddress]);
  const erc20List = useMemo(() => {
    return tokenList.filter((item) => item.type === "ERC-20");
  }, [tokenList]);
  return (
    <div className="bg-nav-bg rounded-xl p-5">
      <div className="font-semibold pb-6">{t("dao.tokens")}</div>
      {loadingList && <Loading />}
      {!loadingList && <Erc20List list={erc20List} />}
    </div>
  );
};

export default TokenTab;
