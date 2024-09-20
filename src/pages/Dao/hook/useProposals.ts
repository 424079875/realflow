import {useEffect, useState} from "react";
import useDaoBaseInfo from "./useDaoBaseInfo";
import {IProposalsItem, IStatus} from "@/type/proposals";
import {
  getStatusAllAnyProposals,
  // getStatusAllProposals,
  // getStatusCloseAllProposals,
} from "@/graph/proposals/api";
// import {IProposalsStatus} from "@/type/graph";
import getPastVotes from "@/web3/methods/proposals/getPastVotes";
import {useAccount} from "wagmi";
import getTokenInfo from "@/web3/methods/getTokenInfo";
import getMetadataInfo from "@/utils/getMetadataInfo";
import {IProposalsMetadata} from "@/type/metadata";
import {multicallStatusAndResult} from "@/web3/methods/multicallStatusAndResult";

const useProposals = (isGetDelegatee: boolean = true, isTimeLine: boolean = false) => {
  const {address} = useAccount();
  const {loading, overview} = useDaoBaseInfo();
  const [status, setStatus] = useState<IStatus>("Any");
  const [seacrch, setSearch] = useState<string>("");
  const [originProposalsList, setOriginProposalsList] = useState<IProposalsItem[]>([]);
  const [proposalsLoading, setProposalsLoading] = useState<boolean>(false);
  const [voteLoading, setVoteLoading] = useState<boolean>(false);
  const [proposalsList, setProposalsList] = useState<IProposalsItem[]>([]);
  const [voteCount, setVoteCount] = useState<string>("0");
  const [symbol, setSymbol] = useState<string>("Vote");
  const [isEmpty, setIsEmpty] = useState<boolean>(false);
  useEffect(() => {
    if (overview.id) {
      getData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [overview.id]);
  // useEffect(() => {
  //   if (isTimeLine) {
  //     getData();
  //   }
  // }, [isTimeLine]);
  // useEffect(() => {
  //   if (seacrch!= null) {
  //     getData();
  //   }
  // }, [seacrch]);
  useEffect(() => {
    if (!loading && overview.id && address && isGetDelegatee) {
      // get vote;
      getVotes();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, overview, address]);
  useEffect(() => {
    if (status === "Any") {
      setProposalsList(originProposalsList);
    } else if (status === "Pending") {
      const list = originProposalsList.filter((item) => parseInt(item.status) === 0);
      setProposalsList(list);
    } else if (status === "Active") {
      const list = originProposalsList.filter((item) => parseInt(item.status) === 1);
      setProposalsList(list);
    } else if (status === "Closed") {
      const list = originProposalsList.filter((item) => parseInt(item.status) >= 2);
      setProposalsList(list);
    }
  }, [status, originProposalsList]);
  const getData = async () => {
    setProposalsLoading(true);
    const list = (await getAnyProposals()) || [];
    console.log("list", list);

    // let list: IProposalsItem[] = [];
    // //get proposal
    // if (status === "Closed") {
    //   list = (await getCloseProposals()) || [];
    // } else if (status === "Any") {
    //   list = (await getAnyProposals()) || [];
    // } else {
    //   list = (await getStatusProposals()) || [];
    // }
    const multicallList = list.map((item) => {
      return {
        proposalId: item.id.split("|")[0],
        userAddress: address as string,
        contractAddress: item.id.split("|")[1],
      };
    });
    console.log("multicallList", multicallList);
    const stateResult = await multicallStatusAndResult(multicallList);
    console.log("stateResult", stateResult);
    for (let i = 0; i < list.length; i++) {
      list[i].status = stateResult[i].state;
      list[i].isShowButton = !stateResult[i].getReceipt;
    }
    console.log("for->list", list);
    setIsEmpty(list.length === 0);
    setProposalsList(list);
    setOriginProposalsList(list);
    setProposalsLoading(false);
  };
  // const getStatusProposals = async () => {
  //   if (!id) return;
  //   const res = await getStatusAllProposals(id, status as IProposalsStatus);
  //   const result = (await Promise.all(
  //     res?.map(async (item) => {
  //       const metadataInfo = (await getMetadataInfo(item.description)) as IProposalsMetadata;
  //       return {
  //         ...item,
  //         metadataInfo: metadataInfo,
  //       };
  //     }),
  //   )) as IProposalsItem[];
  //   return result || [];
  // };
  // const getCloseProposals = async () => {
  //   if (!id) return;
  //   const res = await getStatusCloseAllProposals(id);
  //   const result = (await Promise.all(
  //     res?.map(async (item) => {
  //       const metadataInfo = (await getMetadataInfo(item.description)) as IProposalsMetadata;
  //       return {
  //         ...item,
  //         metadataInfo: metadataInfo,
  //       };
  //     }),
  //   )) as IProposalsItem[];
  //   return result || [];
  // };
  const getAnyProposals = async () => {
    const res = await getStatusAllAnyProposals(
      isTimeLine ? overview.id : undefined,
      seacrch.toString(),
    );
    const result = (await Promise.all(
      res?.map(async (item) => {
        const metadataInfo = (await getMetadataInfo(item.description)) as IProposalsMetadata;
        return {
          ...item,
          metadataInfo: metadataInfo,
        };
      }),
    )) as IProposalsItem[];
    return result || [];
  };
  const getVotes = async () => {
    setVoteLoading(true);
    try {
      //console.log("overview", overview);
      const tokenAddress = overview.currentStrategy.strategyReference;
      // console.log("tokenAddress", tokenAddress);
      const vote = await getPastVotes(tokenAddress, address as `0x${string}`, "");
      //console.log("vote", vote);
      //get vote Name
      const res = await getTokenInfo(tokenAddress);
      setSymbol(res.symbol);
      setVoteCount(vote);
      setVoteLoading(false);
    } catch (err) {
      //console.log("err", err);
    }
  };
  return {
    status,
    proposalsLoading,
    proposalsList,
    voteCount,
    symbol,
    voteLoading,
    isEmpty,
    setStatus,
    setSearch,
  };
};

export default useProposals;
