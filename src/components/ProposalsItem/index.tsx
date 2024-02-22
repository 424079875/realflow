import {Link, useParams} from "react-router-dom";
import AvatarAddress from "../AvatarAddress";
import {formattedTimeDiff} from "@/utils/formate/formateDate";
import CoastVoteButons from "./CastVoteButons";
import {useTranslation} from "react-i18next";

interface IProposalsItem {
  id: string;
  title: string;
  avatar: string;
  address: string;
  time: string;
  isShowButton?: boolean;
}
const ProposalsItem = (props: IProposalsItem) => {
  const {t} = useTranslation();
  const params = useParams();
  const {id, title, time, address, avatar, isShowButton = false} = props;
  const createTs = (() => {
    const r = formattedTimeDiff(time);
    return `${r.value} ${t("common." + r.unit)}`;
  })();
  return (
    <div className="border-b mx-6 py-3 flex">
      <div className="flex-auto">
        <Link
          to={`/${params.id}/proposals/${id}`}
          className="block max-w-fit text-lg font-semibold"
        >
          {title}
        </Link>
        <div className="flex items-center">
          <AvatarAddress avatar={avatar} address={address} rounded />
          <span className="text-base pt-1 mx-1"> · </span>
          <span className="text-base pt-1">
            {t("common.proposalCreated")} {createTs}
            {t("common.timeAgo")}
          </span>
        </div>
      </div>
      {isShowButton && <CoastVoteButons proposalsId={id} />}
    </div>
  );
};

export default ProposalsItem;
