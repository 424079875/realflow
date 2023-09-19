import Filter from "./Filter";
import CreateButton from "../../../components/Button/CreateButton";
import Tab from "@/components/library/Tab";
import useProposals from "../hook/useProposals";
import {IStatus} from "@/type/proposals";
import VoteButton from "@/components/Button/VoteButton";
import ProposalList from "../Components/ProposalList";

const Proposals = () => {
  const {status, voteCount, voteLoading, symbol, proposalsList, proposalsLoading, setStatus} =
    useProposals();
  const changeStatua = (status: IStatus) => {
    setStatus(status);
  };
  return (
    <div>
      <div className="flex justify-between items-center p-6">
        <Filter status={status} changeStatua={changeStatua} />
        <div className=" flex items-center gap-2">
          <VoteButton loading={voteLoading} voteCount={voteCount} symbol={symbol} />
          <CreateButton />
        </div>
      </div>
      <Tab tab="dao.proposalsTitle">
        <ProposalList
          voteCount={voteCount}
          voteLoading={voteLoading}
          loading={proposalsLoading}
          list={proposalsList}
        />
      </Tab>
    </div>
  );
};

export default Proposals;
