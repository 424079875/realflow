import StatusBar from "@/components/StatusBar";
import VoteCount from "./VoteCount";
import useVote from "../hook/useVote";
import CostVote from "./CostVote";
import {IProposalsDetail} from "@/type/proposals";
import {useMemo} from "react";
import {formatEther} from "viem";
import {multicallResult} from "@/web3/methods/multicallStatusAndResult";
import Active from "./Active";
interface IAside {
  detail: IProposalsDetail;
  loading: boolean;
  voteStatus: multicallResult;
}
const Aside = (props: IAside) => {
  const {detail, voteStatus} = props;
  const {voteLoading, voteCount, symbol} = useVote(detail.startBlock);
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
  return (
    <div className="static md:fixed md:top-[72px] md:right-0 w-full md:h-screen md:max-w-[340px] p-6 md:border-l">
      <VoteCount
        count={voteCount}
        symbol={symbol}
        loading={voteLoading}
        blockNumber={detail.startBlock}
      />
      {voteCount !== "0" && <CostVote state={voteStatus} />}
      <StatusBar
        agreeCount={agreeVotes}
        disagreeCount={againstVotes}
        abstainCount={abstainVotes}
        // vote={formatNumber(agreeVotes,"symbol")}
        voteSymbal={symbol}
      />
      <Active
        voteStatus={voteStatus}
        owner={detail?.proposer?.id}
        eta={detail?.eta}
        proposalsId={detail.id}
      />
    </div>
  );
};

export default Aside;
