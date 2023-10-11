import {useEffect, useState} from "react";
import useDaoBaseInfo from "./useDaoBaseInfo";
import {useAccount, useNetwork, useSwitchNetwork} from "wagmi";
import getPastVotes from "@/web3/methods/proposals/getPastVotes";
import getTokenInfo from "@/web3/methods/getTokenInfo";
import useEnvChainId from "@/Hook/common/useEnvChainId";
import {IChain} from "@/type/common";

const useGetVote = () => {
  const {chain} = useNetwork();
  const envChain = useEnvChainId();
  const {switchNetwork} = useSwitchNetwork();
  const {address} = useAccount();
  const envChainId = useEnvChainId();
  const [voteLoading, setVoteLoading] = useState<boolean>(false);
  const [voteCount, setVoteCount] = useState<string>("0");
  const [symbol, setSymbol] = useState<string>("Vote");
  const {loading, overview} = useDaoBaseInfo();
  useEffect(() => {
    if (!loading && overview.id && address) {
      // get vote;
      getVotes();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, overview, address]);
  const getVotes = async () => {
    if (chain?.id !== envChain) {
      return switchNetwork && switchNetwork(envChain);
    }
    setVoteLoading(true);
    try {
      //console.log("overview", overview);
      const tokenAddress = overview.currentStrategy.strategyReference;
      //console.log("tokenAddress", tokenAddress);
      const vote = await getPastVotes(tokenAddress, address as `0x${string}`, "");
      //console.log("vote", vote);
      //get vote Name
      const res = await getTokenInfo(tokenAddress, envChainId as IChain);
      setSymbol(res.symbol);
      setVoteCount(vote);
      setVoteLoading(false);
    } catch (err) {
      //console.log("err", err);
    }
  };
  return {
    voteLoading,
    voteCount,
    symbol,
    governorAddress: overview.id,
  };
};

export default useGetVote;
