import {useCallback, useEffect, useMemo, useState} from "react";
import getPastVotes from "@/web3/methods/proposals/getPastVotes";
import {useAccount} from "wagmi";
import useDaoBaseInfo from "@/pages/Dao/hook/useDaoBaseInfo";
import {formatEther} from "viem";
import getTokenInfo from "@/web3/methods/getTokenInfo";
import useEnvChainId from "@/Hook/common/useEnvChainId";
import {IChain} from "@/type/common";

const useVote = (blockNumber: string) => {
  const envChainId = useEnvChainId();
  const {address} = useAccount();
  const {loading, overview} = useDaoBaseInfo();
  const [voteCount, setVoteCount] = useState<string>("0");
  const [voteLoading, setVoteLoading] = useState<boolean>(true);
  const [symbol, setSymbol] = useState<string>("Vote");
  useEffect(() => {
    if (!loading && overview.id && address) {
      //console.log("overview", overview);
      // get vote;
      getVotes(blockNumber);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, overview, address]);
  const getVotes = useCallback(
    async (blockNumber: string) => {
      setVoteLoading(true);
      try {
        //console.log("overview", overview);
        const tokenAddress = overview.currentStrategy.strategyReference;
        //console.log("tokenAddress", tokenAddress);
        const vote = await getPastVotes(tokenAddress, address as `0x${string}`, blockNumber);
        //get vote Name
        const res = await getTokenInfo(tokenAddress, envChainId as IChain);
        setSymbol(res.symbol);
        //console.log("vote", vote);
        setVoteCount(vote);
      } catch (err) {
        //console.log("err", err);
      }
      setVoteLoading(false);
    },
    [address, overview, envChainId],
  );
  const isCreate = useMemo(() => {
    if (!overview?.currentStrategy) return false;
    const threshold = formatEther(
      overview?.currentStrategy?.proposalThreshold as unknown as bigint,
    );
    return parseFloat(voteCount) > parseInt(threshold);
  }, [voteCount, overview?.currentStrategy]);
  return {
    isCreate,
    voteLoading,
    symbol,
    overview,
    voteCount,
  };
};

export default useVote;
