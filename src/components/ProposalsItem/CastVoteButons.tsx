import Button from "../library/Button";
import useCastVote from "./useCastVote";
import {useState} from "react";
import {Message} from "@/utils/toast";
import {useNetwork, useSwitchNetwork} from "wagmi";
import {chainInfo} from "@/utils/constants/global";
import {useTranslation} from "react-i18next";
import {IExplore} from "@/type/explore";

const CastVoteButons = ({proposalsId, overview}: {proposalsId: string; overview: IExplore}) => {
  const {chain} = useNetwork();
  const {t} = useTranslation();
  const envChain = chainInfo.chainId;
  const {switchNetwork} = useSwitchNetwork();
  const {voteLoading, castVote, loading} = useCastVote(overview);
  const [index, setIndex] = useState<number | undefined>();
  const [type, setType] = useState<0 | 1 | 2>(1);
  const changeIndex = (index: number, type: 0 | 1 | 2) => {
    setIndex(index);
    setType(type);
  };
  const cast = async () => {
    if (voteLoading) return Message.error("checking vote");
    if (chain?.id !== envChain) {
      return switchNetwork && switchNetwork(envChain);
    }
    await castVote(proposalsId.split("|")[0], type);
  };
  return (
    <div className="flex flex-col">
      <div className="flex items-center flex-shrink-0 gap-3 gap-03 mb-6 text-sm">
        <Button
          className={`bg-transparent rounded-md !w-[76px] !h-[32px] ${
            index == 0 ? "!bg-primary-color text-white" : ""
          }`}
          onClick={() => changeIndex(0, 1)}
        >
          <span className=" flex items-center justify-center">{t("proposals.detail.agree")}</span>
        </Button>
        <Button
          className={`bg-transparent rounded-md !w-[76px] !h-[32px] md:hover:!bg-[#ff7777] ${
            index == 1 ? "!bg-[#ff7777]  text-white" : ""
          }`}
          onClick={() => changeIndex(1, 0)}
        >
          <span className=" flex items-center justify-center">{t("proposals.detail.against")}</span>
        </Button>
        <Button
          className={`bg-transparent rounded-md !w-[76px] !h-[32px] md:hover:!bg-[#8571FF] ${
            index == 2 ? "!bg-[#8571FF] text-white" : ""
          }`}
          onClick={() => changeIndex(2, 2)}
        >
          <span className=" flex items-center justify-center">{t("proposals.detail.abstain")}</span>
        </Button>
      </div>
      <Button
        loading={loading}
        disabled={index == undefined}
        className={`bg-primary-color text-white w-[110px] ${
          index == undefined ? "opacity-40" : ""
        }`}
        onClick={() => cast()}
      >
        <span className=" flex items-center justify-center">{t("common.confirm")}</span>
      </Button>
    </div>
  );
};

export default CastVoteButons;
