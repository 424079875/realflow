import {useAppSelector} from "@/store/hook";
import {useMemo} from "react";
import useTimeLock from "./useTimeLock";

const useIsNext = () => {
  const profile = useAppSelector((state) => state.create.profile);
  const strategies = useAppSelector((state) => state.create.strategies);
  const proposal = useAppSelector((state) => state.create.proposal);
  const execution = useAppSelector((state) => state.create.execution);
  const {parseTime} = useTimeLock();
  const profileIsNext = useMemo(() => {
    if (!profile.name) {
      return false;
    }
    return true;
  }, [profile]);
  const strategiesIsNext = useMemo(() => {
    if (strategies.decimals && strategies.symbol && strategies.tokenAddress) return true;
    return false;
  }, [strategies]);
  const proposalIsNext = useMemo(() => {
    return proposal > 0 ? true : false;
  }, [proposal]);
  const executionIsNext = useMemo(() => {
    const {currentDay, currentHour, currentMin} = parseTime();
    const isAllZero = currentHour === 0 && currentDay === 0 && currentMin === 0;
    console.log("isAllZero", isAllZero);
    if (!execution.quorum) return false;
    if (isAllZero) return false;
    return true;
  }, [execution, parseTime]);
  return {
    profileIsNext,
    strategiesIsNext,
    proposalIsNext,
    executionIsNext,
  };
};

export default useIsNext;
