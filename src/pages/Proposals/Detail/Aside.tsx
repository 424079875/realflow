import StatusBar from "@/components/StatusBar";
import VoteCount from "./VoteCount";
import useVote from "../hook/useVote";
import CostVote from "./CostVote";
import {IProposalsDetail} from "@/type/proposals";
import {useMemo} from "react";
import {formatEther} from "viem";
import {multicallResult} from "@/web3/methods/multicallStatusAndResult";
import Active from "./Active";
import {IExplore} from "@/type/explore";
interface IAside {
  detail: IProposalsDetail;
  loading: boolean;
  voteStatus: multicallResult;
  symbol: string;
  overview: IExplore;
}
const Aside = (props: IAside) => {
  const {detail, voteStatus, symbol, overview} = props;
  const {voteLoading, voteCount} = useVote(detail.startBlock);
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
    <div className="h-auto md:w-[280px] max-md:p-4">
      <VoteCount
        overview={overview}
        count={voteCount}
        symbol={symbol}
        loading={voteLoading}
        votingDelay={detail.votingDelay}
        startBlock={detail.startBlock}
        endBlock={detail.endBlock}
      />
      <StatusBar
        agreeCount={agreeVotes}
        disagreeCount={againstVotes}
        abstainCount={abstainVotes}
        // vote={formatNumber(agreeVotes,"symbol")}
        voteSymbal={symbol}
      />
      {voteStatus &&
        parseInt(voteStatus?.state) !== 0 &&
        (parseInt(voteStatus?.state) !== 1 || voteCount !== "0") && (
          <CostVote state={voteStatus} overview={overview} />
        )}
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
