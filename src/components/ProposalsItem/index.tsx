import {Link} from "react-router-dom";
import {formattedTime} from "@/utils/formate/formateDate";
import {useTranslation} from "react-i18next";
import formateAddress from "@/utils/formate/formateAddress";
import CopyButton from "../Button/CopyButton";
// import { formatEther } from "viem";
// import { useMemo } from "react";

interface IProposalsItem {
  id: string;
  title: string;
  avatar: string;
  address: string;
  time: string;
  status: string;
  content: string;
  isShowButton?: boolean;
  agreeVotes: string;
  againstVotes: string;
  abstainVotes: string;
}

const ProposalsItem = (props: IProposalsItem) => {
  const {t} = useTranslation();
  const {
    id,
    title,
    content,
    time,
    address,
    status,
    // agreeVotes, againstVotes, abstainVotes
  } = props;
  const createTs = (() => {
    return formattedTime(time);
  })();

  // const _agreeVotes = useMemo(() => {
  //   return parseFloat(
  //     agreeVotes ? formatEther(agreeVotes as unknown as bigint) : "0",
  //   );
  // }, [agreeVotes]);
  // const _againstVotes = useMemo(() => {
  //   return parseFloat(
  //     againstVotes ? formatEther(againstVotes as unknown as bigint) : "0",
  //   );
  // }, [againstVotes]);
  // const _abstainVotes = useMemo(() => {
  //   return parseFloat(
  //    abstainVotes ? formatEther(abstainVotes as unknown as bigint) : "0",
  //   );
  // }, [abstainVotes]);
  const getStatus = (_status: string) => {
    let text;
    let bg;
    switch (_status.toString()) {
      case "0":
        text = "dao.proposals.status.pending";
        bg = "bg-[#778BFF]";
        break;
      case "2":
      case "7":
        text = "dao.proposals.status.close";
        bg = "bg-[#FF7777]";
        break;
      default:
        text = "dao.proposals.status.active";
        bg = "bg-[#8571FF]";
        break;
    }
    return {
      text,
      bg,
    };
  };
  return (
    <Link
      to={`/${id.split("|")[1]}/proposals/${id}`}
      className=" w-full text-lg flex-1 mb-5 p-5 block bg-nav-bg rounded-xl relative pb-4"
    >
      <div className="font-semibold">{title}</div>
      <div className="text-sm font-normal mt-2.5 mb-5 line-clamp-3 overflow-hidden">{content}</div>
      {/* {
        status !=="0" && status !== "1" &&<div>
          <StatusBar
        agreeCount={_agreeVotes}
        disagreeCount={_againstVotes}
        abstainCount={_abstainVotes}
        // vote={formatNumber(agreeVotes,"symbol")}
        voteSymbal={symbol}
      />
        </div> 
      } */}
      <div className="flex items-center justify-between text-xs text-heading">
        {/* <AvatarAddress avatar={avatar} address={address} rounded /> */}
        <div className="flex items-center">
          {t("setting.address")}：{formateAddress(address)}
          <CopyButton
            text={address}
            className="border-none float-none !w-8 !h-8 !bg-transparent hover:!text-primary-color"
          />
        </div>
        <span>
          {t("common.proposalCreated")} {createTs}
          {/* {t("common.timeAgo")} */}
        </span>
      </div>
      <div
        className={`absolute right-0 top-0 px-3 py-2  text-xs rounded-tr-xl rounded-bl-xl text-white ${
          getStatus(status).bg
        }`}
      >
        {t(getStatus(status).text)}
      </div>
      {/* {isShowButton && <CoastVoteButons proposalsId={id} />} */}
    </Link>
  );
};

export default ProposalsItem;
