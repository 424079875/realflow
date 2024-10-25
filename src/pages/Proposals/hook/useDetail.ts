import {getProposalaDetail} from "@/graph/proposals/api";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setIsReloadDetail} from "@/store/module/proposals";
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
  const [loading, setLoading] = useState<boolean>(true);
  const [detail, setDetail] = useState<IProposalsDetail>({} as IProposalsDetail);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [voteStatus, setVoteStatus] = useState<any[]>([]);
  const dispatch = useAppDispatch();
  const getVotStatusResult = async () => {
    if (params.proposalsId) {
      const votStatusResult = await multicallStatusAndResult([
        {
          proposalId: params.proposalsId.split("|")[0],
          userAddress: address as string,
          contractAddress: params.proposalsId.split("|")[1],
        },
      ]);
      setVoteStatus(votStatusResult);
    }
  };
  useEffect(() => {
    if (params.proposalsId || isReloadDetail) {
      getProposalsDetail();
      getVotStatusResult();
      dispatch(setIsReloadDetail(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params, isReloadDetail, address]);
  // useEffect(() => {
  //   if (address != "0x0000000000000000000000000000000000000000") {
  //     setVoteStatus([]);
  //     getVotStatusResult();
  //   }
  // }, [address]);
  const getProposalsDetail = async () => {
    if (!params.proposalsId || !params.id) return;
    setLoading(true);
    const detail = await getProposalaDetail(params.proposalsId);
    const metadataInfo = await getMetadataInfo(detail.description);
    const result = {
      ...detail,
      metadataInfo: metadataInfo,
    } as IProposalsDetail;
    // get state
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
