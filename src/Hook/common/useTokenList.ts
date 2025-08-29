import {useEffect, useState} from "react";
import {getTokenList} from "@/api";
import {IToken} from "@/type/common";
const useTokenList = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [tokenList, setTokenList] = useState<IToken[]>([]);

  useEffect(() => {
    getData();
  }, []);
  const getData = async () => {
    setIsLoading(true);
    const res = await getTokenList({});
    if (res.data) {
      setTokenList(res.data);
    }
    setIsLoading(false);
  };

  return {isLoading, tokenList};
};

export default useTokenList;
