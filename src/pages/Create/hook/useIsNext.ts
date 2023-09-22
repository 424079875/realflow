import {useAppSelector} from "@/store/hook";
import {useMemo} from "react";
import useTimeLock from "./useTimeLock";
import useEnv from "@/Hook/common/useEnv";
import checkNumber from "@/utils/checkNumber";
import checkAddress from "@/utils/checkAddress";

const useIsNext = () => {
  const env = useEnv();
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
    if (
      strategies.decimals &&
      checkNumber(strategies.decimals) &&
      strategies.symbol &&
      strategies.tokenAddress &&
      checkAddress(strategies.tokenAddress)
    )
      return true;
    return false;
  }, [strategies]);
  const proposalIsNext = useMemo(() => {
    if (env === "prod") {
      return proposal >= 100 ? true : false;
    }
    return proposal > 0 ? true : false;
  }, [proposal, env]);
  const executionIsNext = useMemo(() => {
    const {currentDay, currentHour, currentMin} = parseTime();
    const isAllZero = currentHour === 0 && currentDay === 0 && currentMin === 0;
    //console.log("isAllZero", isAllZero);
    if (env === "prod") {
      console.log("1", isAllZero);
      if (currentDay < 2 || currentDay > 30) {
        return false;
      }
      if (!execution.quorum || parseInt(execution.quorum) < 1000 || isAllZero) return false;
      return true;
    }
    if (!execution.quorum || !checkNumber(execution.quorum) || isAllZero) return false;
    return true;
  }, [execution, parseTime, env]);
  return {
    profileIsNext,
    strategiesIsNext,
    proposalIsNext,
    executionIsNext,
  };
};

export default useIsNext;
