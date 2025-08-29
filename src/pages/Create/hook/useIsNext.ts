import {useAppSelector} from "@/store/hook";
import {useMemo} from "react";
import useTimeLock from "./useTimeLock";
import checkNumber from "@/utils/checkNumber";
import checkAddress from "@/utils/checkAddress";
import {calculateTotalSeconds} from "@/utils/formate/formateNumber";
const minThreshold = import.meta.env.VITE_MIN_THRESHOLD;
const minQuorum = import.meta.env.VITE_MIN_QUORUM;
const minSecond = import.meta.env.VITE_MIN_TIMELOCK_SECOND;
const maxSecond = import.meta.env.VITE_MAX_TIMELOCK_SECOND;
const useIsNext = () => {
  const profile = useAppSelector((state) => state.create.profile);
  const strategies = useAppSelector((state) => state.create.strategies);
  const proposal = useAppSelector((state) => state.create.proposal);
  const execution = useAppSelector((state) => state.create.execution);
  const {parseTime} = useTimeLock();
  const profileIsNext = useMemo(() => {
    const {website, ...restProfile} = profile;
    if (Object.values(restProfile).some((value) => value === "" || value === 0 || value === null)) {
      return false;
    }
    if (profile.website.length > 0 && !profile.website.startsWith("http")) {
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
    return proposal >= minThreshold ? true : false;
  }, [proposal]);
  const executionIsNext = useMemo(() => {
    const {currentDay, currentHour, currentMin} = parseTime();
    const totalSecond = calculateTotalSeconds(currentDay, currentHour, currentMin);
    const isAllZero = currentHour === 0 && currentDay === 0 && currentMin === 0;
    //console.log("isAllZero", isAllZero);
    console.log("1", isAllZero);
    if (totalSecond < minSecond || currentDay > maxSecond) {
      return false;
    }
    if (!execution.quorum || parseInt(execution.quorum) < minQuorum || isAllZero) return false;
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
