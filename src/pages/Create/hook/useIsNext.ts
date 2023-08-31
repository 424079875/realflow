import {useAppSelector} from "@/store/hook";
import {useMemo} from "react";

const useIsNext = () => {
  const profile = useAppSelector((state) => state.create.profile);
  const profileIsNext = useMemo(() => {
    if (!profile.name || !profile.symbol) {
      return false;
    }
    return true;
  }, [profile]);
  return {
    profileIsNext,
  };
};

export default useIsNext;
