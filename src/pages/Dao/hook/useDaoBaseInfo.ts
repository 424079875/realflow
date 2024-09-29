import {getGovernorOverview} from "@/graph";
import {IExplore} from "@/type/explore";
import getMetadataInfo from "@/utils/getMetadataInfo";
import {useEffect, useState} from "react";
import {useParams} from "react-router-dom";

const useDaoBaseInfo = () => {
  const params = useParams();
  const [loading, setLoading] = useState<boolean>(false);
  const [overview, setOverview] = useState<IExplore>({} as IExplore);
  useEffect(() => {
    const getOVerviwe = async () => {
      //console.log("id", params.id);
      if (!params.id) return;
      setLoading(true);
      //get origin graph data
      const overviewDetail = await getGovernorOverview(params.id);
      //console.log("overviewDetail", overviewDetail);
      const metadataInfo = await getMetadataInfo(overviewDetail.metadata);
      const result = {
        ...overviewDetail,
        metadata: metadataInfo,
      } as IExplore;
      setOverview(result);
      setLoading(false);
    };
    if (params.id) {
      getOVerviwe();
    }
  }, [params]);
  return {loading, overview};
};

export default useDaoBaseInfo;
