import {
  getStatusCloseFirstThreeProposals,
  getStatusFirstThreeProposals,
} from "@/graph/proposals/api";
import {IGraphGovernoreItem, IProposalsStatus} from "@/type/graph";
import {IProposalsMetadata} from "@/type/metadata";
import {IProposalsItem, IStatus} from "@/type/proposals";
import getMetadataInfo from "@/utils/getMetadataInfo";
// import getAllProposalsState from "@/web3/methods/proposals/getAllProposalsState";
import {useEffect, useState} from "react";
import {useParams} from "react-router-dom";

const useProposalsFirst = (status: IStatus) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [list, setList] = useState<IProposalsItem[]>([]);
  const [isEmpty, setIsEmpty] = useState<boolean>(false);
  const params = useParams();
  useEffect(() => {
    const getProposals = async () => {
      if (!params.id) return;
      setLoading(true);
      let graphList: IGraphGovernoreItem[] = [];
      if (status === "Closed") {
        graphList = await getStatusCloseFirstThreeProposals(params.id);
      } else {
        graphList = await getStatusFirstThreeProposals(params.id, status as IProposalsStatus);
      }
      // const multicallList = graphList.map((item) => {
      //   return {
      //     tokenAddress: item.strategyReference,
      //     proposalId: item.id,
      //   };
      // });
      // const statusList = await getAllProposalsState(multicallList);
      // console.log("statusList", statusList);
      const result = (await Promise.all(
        graphList?.map(async (item) => {
          const metadataInfo = (await getMetadataInfo(item.description)) as IProposalsMetadata;
          return {
            ...item,
            metadataInfo: metadataInfo,
          };
        }),
      )) as IProposalsItem[];
      // multicall get stats

      setList(result);
      setLoading(false);
      setIsEmpty(result.length === 0);
    };
    if (params.id) {
      getProposals();
    }
  }, [status, params]);
  return {
    loading,
    list,
    isEmpty,
  };
};

export default useProposalsFirst;
