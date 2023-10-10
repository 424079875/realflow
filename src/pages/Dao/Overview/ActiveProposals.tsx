import Tab from "@/components/library/Tab";
import {useTranslation} from "react-i18next";
import ProposalList from "../Components/ProposalList";
import {Link, useParams} from "react-router-dom";
import useProposals from "../hook/useProposals";
import {useMemo} from "react";

const ActiveProposals = () => {
  const params = useParams();
  const {t} = useTranslation();
  const {proposalsList, proposalsLoading, voteCount, voteLoading} = useProposals(false);
  const actoveList = useMemo(() => {
    if (proposalsLoading) return [];
    return proposalsList?.filter((item) => parseInt(item.status) === 1).slice(0, 3) || [];
  }, [proposalsList, proposalsLoading]);
  const isEmpty = useMemo(() => actoveList.length === 0, [actoveList]);
  return (
    <div className="w-full pb-6">
      <Tab tab="dao.active">
        <ProposalList
          voteCount={voteCount}
          voteLoading={voteLoading}
          loading={proposalsLoading}
          list={actoveList}
          isEmpty={isEmpty}
        />
        {!proposalsLoading && !isEmpty && actoveList.length === 3 && (
          <Link to={`/${params.id}/proposals`} className="px-6 py-2 block">
            {t("proposals.detail.seeMore")}
          </Link>
        )}
      </Tab>
    </div>
  );
};

export default ActiveProposals;
