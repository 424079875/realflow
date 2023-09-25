import Button from "../library/Button";
import {HiOutlineCheck, HiOutlineMinusSm, HiOutlineX} from "react-icons/hi";
import useCastVote from "./useCastVote";
import {useState} from "react";
import {Message} from "@/utils/toast";
import {useNetwork, useSwitchNetwork} from "wagmi";
import useEnvChainId from "@/Hook/common/useEnvChainId";

const CastVoteButons = ({proposalsId}: {proposalsId: string}) => {
  const {chain} = useNetwork();
  const envChain = useEnvChainId();
  const {switchNetwork} = useSwitchNetwork();
  const {voteLoading, castVote, loading} = useCastVote();
  const [loadingIndex, setLoadingIndex] = useState<number>(0);
  const cast = async (index: number, type: 0 | 1 | 2) => {
    if (voteLoading) return Message.error("checking vote");
    setLoadingIndex(index);
    if (chain?.id !== envChain) {
      return switchNetwork && switchNetwork(envChain);
    }
    await castVote(proposalsId.split("|")[0], type);
    setLoadingIndex(0);
  };
  return (
    <div className="hidden md:flex items-center flex-shrink-0 gap-2">
      <Button
        loading={loading && loadingIndex === 0}
        buttonType="circle"
        className=" !border-green-500 !w-[38px] !h-[38px]"
        onClick={() => cast(0, 1)}
      >
        <span className=" flex items-center justify-center text-green-500">
          <HiOutlineCheck size={20} />
        </span>
      </Button>
      <Button
        loading={loading && loadingIndex === 1}
        buttonType="circle"
        className=" !border-red-500 !w-[38px] !h-[38px]"
        onClick={() => cast(1, 0)}
      >
        <span className=" flex items-center justify-center text-red-500">
          <HiOutlineX size={20} />
        </span>
      </Button>
      <Button
        loading={loading && loadingIndex === 2}
        buttonType="circle"
        className=" !border-gray-500 !w-[38px] !h-[38px]"
        onClick={() => cast(2, 2)}
      >
        <span className=" flex items-center justify-center text-gray-500">
          <HiOutlineMinusSm size={20} />
        </span>
      </Button>
    </div>
  );
};

export default CastVoteButons;
