import {getGovernorOverview} from "@/graph";
import {IIExploreItem} from "@/type/graph";
import {useEffect, useState} from "react";
import {useParams} from "react-router-dom";

const useDaoBaseInfo = () => {
  const params = useParams();
  const [loading, setLoading] = useState<boolean>(false);
  const [overview, setOverview] = useState<IIExploreItem>({} as IIExploreItem);
  useEffect(() => {
    const getOVerviwe = async () => {
      //console.log("id", params.id);
      if (!params.id) return;
      setLoading(true);
      //get origin graph data
      const overviewDetail = await getGovernorOverview(params.id);
      //console.log("overviewDetail", overviewDetail);
      setOverview(overviewDetail);
      setLoading(false);
    };
    if (params.id) {
      getOVerviwe();
    }
  }, [params]);
  return {loading, overview};
};

export default useDaoBaseInfo;
