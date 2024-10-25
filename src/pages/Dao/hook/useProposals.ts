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
  const currentId = useRef(params.id);

  useEffect(() => {
    const id = params.id;
    currentId.current = id;
    if (params.id || isTimeLine) {
      getData(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id, isTimeLine]);
  useEffect(() => {
    if (params.id) {
      getToken();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id]);
  useEffect(() => {
    let list = originProposalsList.filter((item) =>
      item.metadataInfo.title.includes(seacrch ?? ""),
    );
    if (status === "Pending") {
      list = list.filter((item) => item.status === "0");
    } else if (status === "Active") {
      list = list.filter(
        (item) =>
          item.status == "1" || item.status == "3" || item.status == "4" || item.status == "5",
      );
    } else if (status === "Closed") {
      console.log("originProposalsList", originProposalsList);
      list = list.filter(
        (item) => item.status === "2" || item.status === "6" || item.status === "7",
      );
    }
    setProposalsList(list);
  }, [status, originProposalsList, seacrch]);
  const getData = async (id: string | undefined) => {
    setProposalsLoading(true);
    const list = (await getAnyProposals()) || [];
    if (currentId.current == id) {
      setIsEmpty(list.length === 0);
      setProposalsList(list);
      setOriginProposalsList(list);
      getStatusProposals(list, id);
      getListSymbo(list, id);
      setProposalsLoading(false);
    }
  };

  const getStatusProposals = async (list: IProposalsItem[], id: string | undefined) => {
    const multicallList = list.map((item) => {
      return {
        proposalId: item.id.split("|")[0],
        userAddress: address as string,
        contractAddress: item.id.split("|")[1],
      };
    });
    const stateResult = await multicallStatusAndResult(multicallList, false);
    for (let i = 0; i < list.length; i++) {
      list[i].status = stateResult[i].state.toString();
    }
    if (currentId.current == id) {
      setProposalsList([...list]);
    }
  };

  const getListSymbo = async (list: IProposalsItem[], id: string | undefined) => {
    list.forEach(async (item) => {
      const res = await getTokenInfo(item.strategyReference);
      item.symbol = res.symbol;
    });
    if (currentId.current == id) {
      setProposalsList([...list]);
    }
  };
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
