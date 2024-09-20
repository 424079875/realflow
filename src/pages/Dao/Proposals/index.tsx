import Filter from "./Filter";
import CreateButton from "../../../components/Button/CreateButton";
import useProposals from "../hook/useProposals";
import {IStatus} from "@/type/proposals";
import ProposalList from "../Components/ProposalList";
import StepBox from "@/pages/Create/components/body/StepBox";
import Input from "@/components/library/Input";
import {FiSearch} from "react-icons/fi";

const Proposals = () => {
  const {status, voteCount, voteLoading, proposalsList, proposalsLoading, setStatus, setSearch} =
    useProposals(false);
  const changeStatua = (status: IStatus) => {
    setStatus(status);
  };
  const changeSearch = (e: React.FocusEvent<HTMLInputElement>) => {
    // e.target.value
    setSearch(e.target.value);
  };
  return (
    <div className="flex-1">
      <StepBox title="dao.aside.proposals">
        <div className="flex justify-between items-center pl-2 pt-4 pb-6">
          <Input
            className="w-[350px] h-[52px]"
            prepend={<FiSearch className="ml-4" size={28} />}
            append={<Filter status={status} changeStatua={changeStatua} />}
            placeholder="Search"
            onChange={changeSearch}
          />
          <div className=" flex items-center gap-2">
            {/* <VoteButton loading={voteLoading} voteCount={voteCount} symbol="" /> */}
            <CreateButton />
          </div>
        </div>
        {/* <Tab tab="dao.proposalsTitle"> */}
        <ProposalList
          voteCount={voteCount}
          voteLoading={voteLoading}
          loading={proposalsLoading}
          list={proposalsList}
        />
        {/* </Tab> */}
      </StepBox>
    </div>
  );
};

export default Proposals;
