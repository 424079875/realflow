import {useEffect, useRef, useState} from "react";
import useDaoBaseInfo from "./useDaoBaseInfo";
import {IProposalsItem, IStatus} from "@/type/proposals";
import {
  getStatusAllAnyProposals,
  // getStatusAllProposals,
  // getStatusCloseAllProposals,
} from "@/graph/proposals/api";
// import {IProposalsStatus} from "@/type/graph";
import {useAccount} from "wagmi";
import getTokenInfo from "@/web3/methods/getTokenInfo";
import getMetadataInfo from "@/utils/getMetadataInfo";
import {IProposalsMetadata} from "@/type/metadata";
import {multicallStatusAndResult} from "@/web3/methods/multicallStatusAndResult";
import {useParams} from "react-router-dom";

const useProposals = (isTimeLine: boolean = false) => {
  const {address} = useAccount();
  const params = useParams();
  const {overview} = useDaoBaseInfo();
  const [status, setStatus] = useState<IStatus>("Any");
  const [seacrch, setSearch] = useState<string | null>(null);
  const [originProposalsList, setOriginProposalsList] = useState<IProposalsItem[]>([]);
  const [proposalsLoading, setProposalsLoading] = useState<boolean>(false);
  const [voteLoading, setVoteLoading] = useState<boolean>(false);
  const [proposalsList, setProposalsList] = useState<IProposalsItem[]>([]);
  const [symbol, setSymbol] = useState<string>("Vote");
  const [isEmpty, setIsEmpty] = useState<boolean>(false);
  const debounceText = useDebounceHook(seacrch, 200);
  const seacrchRef = useRef(seacrch);
  useEffect(() => {
    if (params.id || isTimeLine || debounceText != null) {
      getData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id, isTimeLine, debounceText]);
  useEffect(() => {
    if (params.id) {
      getToken();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id]);
  useEffect(() => {
    if (status === "Any") {
      setProposalsList(originProposalsList);
    } else if (status === "Pending") {
      const list = originProposalsList.filter((item) => item.status === "0");
      setProposalsList(list);
    } else if (status === "Active") {
      const list = originProposalsList.filter(
        (item) => item.status !== "0" && item.status !== "2" && item.status !== "7",
      );
      setProposalsList(list);
    } else if (status === "Closed") {
      console.log("originProposalsList", originProposalsList);
      const list = originProposalsList.filter((item) => item.status === "2" || item.status === "7");
      setProposalsList(list);
    }
  }, [status, originProposalsList]);
  function useDebounceHook(value: string | null, delay: number) {
    const [debounceValue, setDebounceValue] = useState(value);
    useEffect(() => {
      const timer = setTimeout(() => setDebounceValue(value), delay);
      return () => clearTimeout(timer);
    }, [value, delay]);
    return debounceValue;
  }
  const getData = async () => {
    setProposalsLoading(true);
    seacrchRef.current = seacrch;
    const list = (await getAnyProposals()) || [];
    if (list.length == 0 || seacrchRef.current !== seacrch) {
      setIsEmpty(true);
      setProposalsList(list);
      setOriginProposalsList(list);
      setProposalsLoading(false);
      return;
    }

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
    const stateResult = await multicallStatusAndResult(multicallList, false);
    console.log("stateResult", stateResult);
    for (let i = 0; i < list.length; i++) {
      list[i].status = stateResult[i].state.toString();
      // list[i].isShowButton = !stateResult[i].getReceipt;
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
    const res = await getStatusAllAnyProposals(!isTimeLine ? params.id : undefined, seacrch ?? "");
    const result = (await Promise.all(
      res?.map(async (item) => {
        const metadataInfo = (await getMetadataInfo(item.description)) as IProposalsMetadata;
        return {
          ...item,
          metadataInfo: metadataInfo,
        };
      }),
    )) as IProposalsItem[];
    console.log("getAnyProposals", result);
    return result || [];
  };
  const getToken = async () => {
    setVoteLoading(true);
    try {
      //console.log("overview", overview);
      const tokenAddress = overview.currentStrategy.strategyReference;
      // console.log("tokenAddress", tokenAddress);
      //console.log("vote", vote);
      //get vote Name
      const res = await getTokenInfo(tokenAddress);
      setSymbol(res.symbol);
      setVoteLoading(false);
    } catch (err) {
      setVoteLoading(false);
      //console.log("err", err);
    }
  };
  return {
    status,
    proposalsLoading,
    proposalsList,
    symbol,
    voteLoading,
    isEmpty,
    setStatus,
    setSearch,
  };
};

export default useProposals;
