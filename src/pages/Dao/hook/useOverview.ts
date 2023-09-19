import {getGovernorOverview} from "@/graph";
import {useAppSelector} from "@/store/hook";
import {IExplore} from "@/type/explore";
import getMetadataInfo from "@/utils/getMetadataInfo";
import {useEffect, useState} from "react";
import {useParams} from "react-router-dom";

const useOverview = () => {
  const params = useParams();
  const favoriteList = useAppSelector((state) => state.favorite.list);
  const [loading, setLoading] = useState<boolean>(false);
  const [overview, setOverview] = useState<IExplore>({} as IExplore);
  useEffect(() => {
    const getOVerviwe = async () => {
      //console.log("id", params.id);
      if (!params.id) return;
      setLoading(true);
      //get origin graph data
      const overviewDetail = await getGovernorOverview(params.id);
      //forEach get metadata
      const metadataInfo = await getMetadataInfo(overviewDetail.metadata);
      const result = {
        ...overviewDetail,
        isFavorite:
          favoriteList.findIndex((favorite) => favorite.id === overviewDetail.id) !== -1
            ? true
            : false,
        metadata: metadataInfo,
      } as IExplore;
      setOverview(result);
      setLoading(false);
    };
    if (params.id) {
      getOVerviwe();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);
  return {loading, overview};
};

export default useOverview;
