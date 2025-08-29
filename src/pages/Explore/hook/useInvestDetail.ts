import {getInvestDetail} from "@/api";
import {IToken} from "@/type/common";
import {useEffect, useState} from "react";
import {useParams} from "react-router-dom";

interface IInvestDetail {
  currentReleaseAmount: string;
  projectChineseName: string;
  projectEnglishName: string;
  projectSymbol: string;
  projectLogo: string;
  releaseCount: string;
  releaseAmount: string;
  releaseMinAmount: string;
  releaseMaxAmount: string;
  expectedRevenueCn: string;
  expectedRevenueEn: string;
  releaseStartTime: string;
  releaseEndTime: string;
  projectStartTime: string;
  projectEndTime: string;
  website: string;
  descriptionEn: string;
  descriptionCn: string;
  evidence: string;
  releaseToken: IToken;
  releasePrice: string;
  supportAddress: string;
  tokenAddress: string;
}
const useInvestDetail = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [detail, setDetail] = useState<IInvestDetail>();
  const params = useParams();
  const getData = async () => {
    setLoading(true);
    const {id} = params; // 获取 id 参数
    const result = await getInvestDetail(id || "");
    //console.log("result", result);
    setDetail(result.data);
    setLoading(false);
  };
  useEffect(() => {
    getData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return {loading, detail, getData};
};

export default useInvestDetail;
