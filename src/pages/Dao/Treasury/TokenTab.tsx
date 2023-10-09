import Tab from "@/components/library/Tab";
import {useEffect, useMemo, useState} from "react";
import Erc20List from "./Erc20List";
import Erc721List from "./Erc721List";
import getTokenList from "@/web3/methods/getTokenList";
import {ResultItem} from "@/type/dao/token";
import {formatEther} from "viem";
const tabList = [
  {
    name: "dao.tokens",
    value: "tokens",
  },
  // {
  //   name: "dao.nfts",
  //   value: "nfts",
  // },
];
/*
[
          {
            contractAddress: "0x9ac2f6c9b0a411b336edb487bb5e8588da36b180",
            balance: "1",
            symbol: "123",
            name: "ERC721",
            decimals: "18",
            type: "123",
          },
        ]


*/
const TokenTab = ({timelockAddress}: {timelockAddress: string}) => {
  const [currentTab, setCurrentTab] = useState<string>("tokens");
  const [tokenList, setTokenList] = useState<ResultItem[]>([]);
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
  }, [currentTab, timelockAddress]);
  const erc20List = useMemo(() => {
    return tokenList.filter((item) => item.type === "ERC-20");
  }, [tokenList]);
  const erc721List = useMemo(() => {
    return tokenList.filter((item) => item.type === "ERC-1155" || item.type === "ERC-721");
  }, [tokenList]);
  const currentMode = useMemo(() => {
    return currentTab === "tokens" ? (
      <Erc20List list={erc20List} />
    ) : (
      <Erc721List list={erc721List} />
    );
  }, [currentTab, erc20List, erc721List]);
  const changeTab = (value: string) => {
    //console.log("value", value);
    setCurrentTab(value);
  };
  return (
    <div>
      <Tab tabsList={tabList} defaultTab={currentTab} onTabChange={changeTab}>
        <div className="py-4 px-6">{currentMode}</div>
      </Tab>
    </div>
  );
};

export default TokenTab;
