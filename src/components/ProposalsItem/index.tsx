import {Link} from "react-router-dom";
import {formattedTime} from "@/utils/formate/formateDate";
import {useTranslation} from "react-i18next";
import formateAddress from "@/utils/formate/formateAddress";
import CopyButton from "../Button/CopyButton";
import Loading from "../library/Loading";
import {formatEther} from "viem";
import {useMemo} from "react";
import {FaCheck} from "react-icons/fa6";
import {formatNumber} from "@/utils/formate/formateNumber";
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
  symbol: string;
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
    agreeVotes,
    againstVotes,
    abstainVotes,
    symbol,
  } = props;
  const createTs = (() => {
    return formattedTime(time);
  })();

  const agreeCount = useMemo(() => {
    return parseFloat(agreeVotes ? formatEther(agreeVotes as unknown as bigint) : "0");
  }, [agreeVotes]);
  const disagreeCount = useMemo(() => {
    return parseFloat(againstVotes ? formatEther(againstVotes as unknown as bigint) : "0");
  }, [againstVotes]);
  const abstainCount = useMemo(() => {
    return parseFloat(abstainVotes ? formatEther(abstainVotes as unknown as bigint) : "0");
  }, [abstainVotes]);
  const totalVotes = useMemo(() => {
    return agreeCount + disagreeCount + abstainCount;
  }, [agreeCount, disagreeCount, abstainCount]);
  const agreePercentage = useMemo(() => {
    return (agreeCount / totalVotes) * 100 || 0;
  }, [agreeCount, totalVotes]);
  const disagreePercentage = useMemo(() => {
    return (disagreeCount / totalVotes) * 100 || 0;
  }, [disagreeCount, totalVotes]);
  const abstainPercentage = useMemo(() => {
    return (abstainCount / totalVotes) * 100 || 0;
  }, [abstainCount, totalVotes]);
  const getStatus = (_status: string) => {
    let text;
    let bg;
    switch (_status?.toString()) {
      case "0":
        text = "dao.proposals.status.pending";
        bg = "bg-[#778BFF]";
        break;
      case "2":
      case "6":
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
      className="text-lg flex-1 mb-5 p-5 block bg-nav-bg rounded-xl relative pb-4"
    >
      <div className="font-semibold">{title}</div>
      <div className="text-sm font-normal mt-2.5 line-clamp-3 overflow-hidden break-words mb-3">
        {content}
      </div>
      {(status == "2" || status == "6" || status == "7") && (
        <div>
          <div className="relative mt-1 w-full text-xs">
            <div className="absolute ml-3 flex items-center leading-[39px] text-skin-link">
              {agreeCount > disagreeCount && agreeCount > abstainCount && (
                <FaCheck className="-ml-1 mr-2 text-sm" />
              )}
              <span className="font-bold">{t("proposals.detail.agree")}</span>
              <span className="ml-1 text-skin-text">
                {formatNumber(agreeCount.toString(), "symbol")} {symbol}
              </span>
            </div>
            <div className="absolute right-0 mr-3 leading-[36px] text-skin-link">
              {agreePercentage.toFixed(2)}%
            </div>
            <div
              className="h-[36px] rounded-md bg-border-color"
              style={{width: `${agreePercentage}%`}}
            ></div>
          </div>
          <div className="relative mt-1 w-full text-xs">
            <div className="absolute ml-3 flex items-center leading-[39px] text-skin-link">
              {disagreeCount > agreeCount && disagreeCount > abstainCount && (
                <FaCheck className="-ml-1 mr-2 text-sm" />
              )}
              <span className="font-bold">{t("proposals.detail.against")}</span>
              <span className="ml-1 text-skin-text">
                {formatNumber(disagreeCount.toString(), "symbol")} {symbol}
              </span>
            </div>
            <div className="absolute right-0 mr-3 leading-[36px] text-skin-link">
              {disagreePercentage.toFixed(2)}%
            </div>
            <div
              className="h-[36px] rounded-md bg-border-color"
              style={{width: `${disagreePercentage}%`}}
            ></div>
          </div>
          <div className="relative mt-1 w-full text-xs">
            <div className="absolute ml-3 flex items-center leading-[39px] text-skin-link">
              {abstainCount > agreeCount && abstainCount > disagreeCount && (
                <FaCheck className="-ml-1 mr-2 text-sm" />
              )}
              <span className="font-bold">{t("proposals.detail.abstain")}</span>
              <span className="ml-1 text-skin-text">
                {formatNumber(abstainCount.toString(), "symbol")} {symbol}
              </span>
            </div>
            <div className="absolute right-0 mr-3 leading-[36px] text-skin-link">
              {abstainPercentage.toFixed(2)}%
            </div>
            <div
              className="h-[36px] rounded-md bg-border-color"
              style={{width: `${abstainPercentage}%`}}
            ></div>
          </div>
        </div>
      )}
      <div className="flex items-center justify-between text-xs text-heading pt-2">
        {/* <AvatarAddress avatar={avatar} address={address} rounded /> */}
        <div className="flex justify-start items-center">
          <span className="w-max">
            {t("setting.address")}：{formateAddress(address)}
          </span>
          <CopyButton
            text={address}
            className="border-none float-none !w-8 !h-8 !bg-transparent md:hover:!text-primary-color"
          />
        </div>
        <span className="text-right">
          {t("common.proposalCreated")} {createTs}
          {/* {t("common.timeAgo")} */}
        </span>
      </div>
      <div
        className={`absolute right-0 top-0 px-2 py-1  text-xs rounded-tr-xl rounded-bl-xl text-white ${
          getStatus(status).bg
        }`}
      >
        {status && <span>{t(getStatus(status).text)}</span>}
        {!status && <Loading min />}
      </div>
    </Link>
  );
};

export default ProposalsItem;
