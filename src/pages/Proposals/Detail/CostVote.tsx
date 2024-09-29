import CastVoteButons from "@/components/ProposalsItem/CastVoteButons";
import {IExplore} from "@/type/explore";
import {multicallResult} from "@/web3/methods/multicallStatusAndResult";
import {useTranslation} from "react-i18next";
import {useParams} from "react-router-dom";
const CostVote = ({state, overview}: {state: multicallResult; overview: IExplore}) => {
  const params = useParams();
  const {t} = useTranslation();
  return (
    <div className="bg-nav-bg rounded-xl p-4 shadow-cardShow mb-5">
      <h2 className="pb-4 text-base tracking-wider">{t("proposals.castVote")}</h2>
      <div>
        {parseInt(state?.state) !== 1 && parseInt(state?.state) !== 0 && (
          <span>{t("proposals.closeVote")}</span>
        )}
        {parseInt(state?.state) == 1 && !state?.getReceipt && (
          <CastVoteButons proposalsId={params.proposalsId || ""} overview={overview} />
        )}
        {parseInt(state?.state) === 1 && state?.getReceipt && <span>{t("proposals.voted")}</span>}
      </div>
    </div>
  );
};

export default CostVote;
