import {getExploreNoSearch} from "@/graph";
import {useAppSelector} from "@/store/hook";
import {IExplore} from "@/type/explore";
import axios from "axios";
import {useEffect, useState} from "react";

const useExploreData = () => {
  const favoriteList = useAppSelector((state) => state.favorite.list);
  const [loading, setLoading] = useState<boolean>(false);
  const [list, setList] = useState<IExplore[]>([]);
  const [isEmpty, setIsEmpty] = useState<boolean>(false);
  useEffect(() => {
    const getGraph = async () => {
      setLoading(true);
      //get origin graph data
      const list = await getExploreNoSearch(1000, 0);
      //console.log("list", list);
      //forEach get metadata
      const result = (await Promise.all(
        list.map(async (item) => {
          const {data: metadata} = await axios.get(item.metadata);
          //console.log("matadata", metadata);
          return {
            ...item,
            metadata,
            isFavorite:
              favoriteList.findIndex((favorite) => favorite.id === item.id) !== -1 ? true : false,
          };
        }),
      )) as IExplore[];
      //console.log("result", result);
      setList(result);
      setIsEmpty(result.length === 0);
      setLoading(false);
    };
    getGraph();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return {loading, list, isEmpty};
};

export default useExploreData;
