import Discussion from "./Discussion";
import {getAddressAvatar} from "@/utils/getAvatar";
import ListItem from "@/feature/Modal/ListItem";
import {formattedTimeDiff} from "@/utils/formate/formateDate";
import formateAddress from "@/utils/formate/formateAddress";
import ProposalsContext from "./Context";
import Aside from "./Aside";
import useDetail from "../hook/useDetail";
import Loading from "@/components/library/Loading";
import {timeStampToDate} from "@/utils/formate/formateTime";
import Execution from "./Execution";
import {useMemo} from "react";
import {useTranslation} from "react-i18next";
import {formatNumber} from "@/utils/formate/formateNumber";
import {formatEther} from "viem";

const ProposalsDetail = () => {
  const {t} = useTranslation();
  const {loading, detail, voteStatus} = useDetail();
  console.log("detail", detail);
  const agreeVotes = useMemo(() => {
    return parseFloat(
      detail?.agreeVotes ? formatEther(detail?.agreeVotes as unknown as bigint) : "0",
    );
  }, [detail]);
  const againstVotes = useMemo(() => {
    return parseFloat(
      detail?.againstVotes ? formatEther(detail?.againstVotes as unknown as bigint) : "0",
    );
  }, [detail]);
  const abstainVotes = useMemo(() => {
    return parseFloat(
      detail?.abstainVotes ? formatEther(detail?.abstainVotes as unknown as bigint) : "0",
    );
  }, [detail]);
  const totalVote = useMemo(() => {
    return agreeVotes + againstVotes + abstainVotes;
  }, [agreeVotes, againstVotes, abstainVotes]);
  const createTs = (() => {
    const r = formattedTimeDiff(timeStampToDate(detail?.createTimestamp || ""));
    return `${r.value} ${t("common." + r.unit)}`;
  })();
  if (loading) {
    return (
      <div className="w-full p-6">
        <Loading />
      </div>
    );
  }
  return (
    <div className="w-full px-6 py-4">
      <div className="flex-1 md:mr-[340px]">
        <ListItem
          className="border-b pb-4"
          avatar={getAddressAvatar(detail?.proposer?.id || "")}
          label={formateAddress(detail?.proposer?.id || "")}
          desc={`${t("common.proposalCreated")} ${createTs}${t("common.timeAgo")}`}
          value={detail?.proposer?.id || ""}
        />
        <div className="px-4 mx-auto pt-5 pb-4 max-w-[630px]">
          <ProposalsContext
            title={detail?.metadataInfo?.title || ""}
            content={detail?.metadataInfo?.content || ""}
          />
          <Discussion url={detail?.metadataInfo?.discustion || ""} />
          <Execution
            loading={loading}
            targets={detail?.targets || []}
            calldatas={detail?.calldatas || []}
            values={detail?.values || []}
          />
          <div className="flex items-center pt-6">
            <span className="pr-1">{formatNumber(totalVote, "symbol")}</span>
            <span>{t("proposals.detail.votes")}</span>
            <span className="px-1">·</span>
            <span>
              {t("common.proposalCreated")} {createTs}
              {t("common.timeAgo")}
            </span>
          </div>
        </div>
      </div>
      <Aside loading={loading} detail={detail} voteStatus={voteStatus[0]} />
    </div>
  );
};

export default ProposalsDetail;
