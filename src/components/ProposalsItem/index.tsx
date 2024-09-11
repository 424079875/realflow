import {Link, useParams} from "react-router-dom";
import {formattedTime} from "@/utils/formate/formateDate";
import {useTranslation} from "react-i18next";
import formateAddress from "@/utils/formate/formateAddress";

interface IProposalsItem {
  id: string;
  title: string;
  avatar: string;
  address: string;
  time: string;
  status: string;
  content: string;
  isShowButton?: boolean;
}

const ProposalsItem = (props: IProposalsItem) => {
  const {t} = useTranslation();
  const params = useParams();
  const {id, title, content, time, address, status} = props;
  const createTs = (() => {
    return formattedTime(time);
  })();
  const getStatus = (status: string) => {
    let text;
    let color;
    switch (status) {
      case "0":
        text = "dao.proposals.status.pending";
        color = "#778BFF";
        break;
      case "1":
        text = "dao.proposals.status.active";
        color = "#8571FF";
        break;
      default:
        text = "dao.proposals.status.close";
        color = "#FF7777";
        break;
    }
    return {
      text,
      color,
    };
  };
  return (
    <Link
      to={`/${params.id}/proposals/${id}`}
      className=" w-full text-lg flex-1 mb-5 p-5 block bg-nav-bg rounded-xl relative"
    >
      <div className="font-semibold">{title}</div>
      <div className="text-sm font-normal pt-2.5 pb-5">{content}</div>
      <div className="flex items-center justify-between text-xs text-heading">
        {/* <AvatarAddress avatar={avatar} address={address} rounded /> */}
        <span>
          {t("setting.address")}：{formateAddress(address)}
        </span>
        <span>
          {t("common.proposalCreated")} {createTs}
          {/* {t("common.timeAgo")} */}
        </span>
      </div>
      <div
        className={`absolute right-0 top-0 px-3 py-2  text-xs rounded-tr-xl rounded-bl-xl text-white bg-[${
          getStatus(status).color
        }]`}
      >
        {t(getStatus(status).text)}
      </div>
      {/* {isShowButton && <CoastVoteButons proposalsId={id} />} */}
    </Link>
  );
};

export default ProposalsItem;
