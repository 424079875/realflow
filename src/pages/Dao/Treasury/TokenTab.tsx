import Tab from "@/components/library/Tab";
import {useMemo, useState} from "react";
import Erc20List from "./Erc20List";
import Erc721List from "./Erc721List";
const tabList = [
  {
    name: "dao.tokens",
    value: "tokens",
  },
  {
    name: "dao.nfts",
    value: "nfts",
  },
];
const TokenTab = () => {
  const [currentTab, setCurrentTab] = useState<string>("tokens");
  const currentMode = useMemo(() => {
    return currentTab === "tokens" ? (
      <Erc20List list={[]} />
    ) : (
      <Erc721List
        list={[
          {
            contractAddress: "0x9ac2f6c9b0a411b336edb487bb5e8588da36b180",
            balance: "1",
            symbol: "123",
            name: "ERC721",
            decimals: "18",
            type: "123",
          },
        ]}
      />
    );
  }, [currentTab]);
  const changeTab = (value: string) => {
    console.log("value", value);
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
