import {getMarkettList} from "@/api";
import {ITrade} from "@/type/trade";
import {useEffect, useState} from "react";

const useSellData = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [statu, setStatu] = useState<string>("");
  const [list, setList] = useState<ITrade[]>([]);
  const [isEmpty, setIsEmpty] = useState<boolean>(false);
  const getGraph = async (searchValue?: string) => {
    setLoading(true);
    //get origin graph data
    const params: any = {
      name: searchValue,
    };
    if (statu) params.status = statu;
    const result = await getMarkettList(params);
    //console.log("result", result);
    setList(result.data.response);
    setIsEmpty(result.data.response.length === 0);
    setLoading(false);
  };
  useEffect(() => {
    getGraph();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statu]);
  return {loading, list, isEmpty, getGraph, setStatu};
};

export default useSellData;
