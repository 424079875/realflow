import Tab from "@/components/library/Tab";
import ProposalList from "../Components/ProposalList";
import {useTranslation} from "react-i18next";
import {Link, useParams} from "react-router-dom";
import useProposals from "../hook/useProposals";
import {useMemo} from "react";

const CloseProposals = () => {
  const params = useParams();
  const {t} = useTranslation();
  const {proposalsList, proposalsLoading} = useProposals(false);
  const closedList = useMemo(() => {
    if (proposalsLoading) return [];
    return proposalsList.filter((item) => parseInt(item.status) >= 2).slice(0, 3);
  }, [proposalsList, proposalsLoading]);
  const isEmpty = useMemo(() => closedList.length === 0, [closedList]);
  return (
    <div className="w-full pb-6">
      <Tab tab="dao.close">
        <ProposalList loading={proposalsLoading} list={closedList} isEmpty={isEmpty} />
        {!proposalsLoading && !isEmpty && closedList.length === 3 && (
          <Link to={`/${params.id}/proposals`} className="px-6 py-2 block">
            {t("proposals.detail.seeMore")}
          </Link>
        )}
      </Tab>
    </div>
  );
};

export default CloseProposals;
