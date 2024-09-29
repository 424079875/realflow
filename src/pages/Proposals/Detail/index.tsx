import Discussion from "./Discussion";
import ProposalsContext from "./Context";
import Aside from "./Aside";
import useDetail from "../hook/useDetail";
import Loading from "@/components/library/Loading";
import Execution from "./Execution";
import {useEffect, useMemo, useState} from "react";
import {formatEther} from "viem";
import VoteList from "./VoteList";
import useDaoBaseInfo from "@/pages/Dao/hook/useDaoBaseInfo";
import getTokenInfo from "@/web3/methods/getTokenInfo";

const ProposalsDetail = () => {
  const {loading, detail, voteStatus} = useDetail();
  const {overview} = useDaoBaseInfo();
  const [symbol, setSymbol] = useState<string>("Vote");
  const [decimals, setDecimals] = useState<string>("18");

  useEffect(() => {
    const getToken = async () => {
      const tokenAddress = overview?.currentStrategy?.strategyReference;
      if (!tokenAddress) return;
      const res = await getTokenInfo(tokenAddress);
      setSymbol(res.symbol);
      setDecimals(res.decimals);
    };
    console.log("overview", overview);
    getToken();
  }, [overview]);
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

  // const createTs = (() => {
  //   const r = formattedTimeDiff(timeStampToDate(detail?.createTimestamp || ""));
  //   return `${r.value} ${t("common." + r.unit)}`;
  // })();
  if (loading) {
    return (
      <div className="w-full p-6">
        <Loading />
      </div>
    );
  }
  return (
    <div className="h-full md:max-w-[980px] md:flex justify-center overflow-hidden mx-auto md:p-5 max-md:py-4">
      {/* <ListItem
          className="border-b pb-4"
          avatar={getAddressAvatar(detail?.proposer?.id || "")}
          label={formateAddress(detail?.proposer?.id || "")}
          desc={`${t("common.proposalCreated")} ${createTs}${t("common.timeAgo")}`}
          value={detail?.proposer?.id || ""}
        /> */}
      <div className="px-4 mx-auto md:w-[640px]">
        <div className="bg-nav-bg rounded-xl pt-6 pb-5 mb-5">
          <ProposalsContext
            title={detail?.metadataInfo?.title || ""}
            address={detail?.proposer?.id || ""}
            content={detail?.metadataInfo?.content || ""}
          />
          <Discussion url={detail?.metadataInfo?.discustion || ""} />
        </div>

        <Execution
          loading={loading}
          targets={detail?.targets || []}
          calldatas={detail?.calldatas || []}
          values={detail?.values || []}
        />
        <VoteList id={detail?.id} votes={totalVote} symbol={symbol} decimals={decimals} />
        {/* <div className="flex items-center pt-6">
            <span className="pr-1">{formatNumber(totalVote, "symbol")}</span>
            <span>{t("proposals.detail.votes")}</span>
            <span className="px-1">·</span>
            <span>
              {t("common.proposalCreated")} {createTs}
              {t("common.timeAgo")}
            </span>
          </div> */}
      </div>
      <Aside
        loading={loading}
        detail={detail}
        overview={overview}
        voteStatus={voteStatus[0]}
        symbol={symbol}
      />
    </div>
  );
};

export default ProposalsDetail;
