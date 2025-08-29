import {getInvestList} from "@/api";
import {IExplore} from "@/type/explore";
import {useEffect, useState} from "react";

const useExploreData = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [statu, setStatu] = useState<string>("");
  const [list, setList] = useState<IExplore[]>([]);
  const [isEmpty, setIsEmpty] = useState<boolean>(false);
  const getGraph = async (searchValue?: string) => {
    setLoading(true);
    //get origin graph data
    const params: any = {
      name: searchValue,
    };
    if (statu) params.status = statu;
    const result = await getInvestList(params);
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

export default useExploreData;
