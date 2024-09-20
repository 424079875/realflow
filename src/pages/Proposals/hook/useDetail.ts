import {getProposalaDetail} from "@/graph/proposals/api";
import {useAppSelector} from "@/store/hook";
import {IProposalsDetail} from "@/type/proposals";
import getMetadataInfo from "@/utils/getMetadataInfo";
import {multicallStatusAndResult} from "@/web3/methods/multicallStatusAndResult";
import {useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import {useAccount} from "wagmi";

const useDetail = () => {
  const params = useParams();
  const {address} = useAccount();
  const isReloadDetail = useAppSelector((state) => state.proposals.isReloadDetail);
  const [loading, setLoading] = useState<boolean>(false);
  const [detail, setDetail] = useState<IProposalsDetail>({} as IProposalsDetail);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [voteStatus, setVoteStatus] = useState<any[]>([]);
  useEffect(() => {
    if (params.proposalsId) {
      console.log("params.proposalsId", params.proposalsId);
      getProposalsDetail();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params, isReloadDetail]);
  const getProposalsDetail = async () => {
    console.log("params.proposalsId", params.proposalsId);
    if (!params.proposalsId || !params.id) return;
    setLoading(true);
    const detail = await getProposalaDetail(params.proposalsId);
    console.log("detail1", detail);
    const metadataInfo = await getMetadataInfo(detail.description);
    const result = {
      ...detail,
      metadataInfo: metadataInfo,
    } as IProposalsDetail;
    // get state
    const votStatusResult = await multicallStatusAndResult([
      {
        proposalId: params.proposalsId.split("|")[0],
        userAddress: address as string,
        contractAddress: params.proposalsId.split("|")[1],
      },
    ]);
    setVoteStatus(votStatusResult);
    // get vote result
    setDetail(result);
    setLoading(false);
  };

  return {
    loading,
    detail,
    voteStatus,
  };
};

export default useDetail;
