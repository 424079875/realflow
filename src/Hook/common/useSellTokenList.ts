import {useEffect, useState} from "react";
import {getSellTokenList} from "@/api";
import {IToken} from "@/type/common";
const useSellTokenList = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [tokenList, setTokenList] = useState<IToken[]>([]);

  useEffect(() => {
    getData();
  }, []);
  const getData = async () => {
    setIsLoading(true);
    const res = await getSellTokenList({});
    if (res.data) {
      setTokenList(res.data);
    }
    setIsLoading(false);
  };

  return {isLoading, tokenList};
};

export default useSellTokenList;
