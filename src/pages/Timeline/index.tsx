import Filter from "@/pages/Dao/Proposals/Filter";
import useProposals from "@/pages/Dao/hook/useProposals";
import {IStatus} from "@/type/proposals";
import ProposalList from "@/pages/Dao/Components/ProposalList";
import StepBox from "@/pages/Create/components/body/StepBox";
import Input from "@/components/library/Input";
import {FiSearch} from "react-icons/fi";

const Timeline = () => {
  const {status, voteCount, voteLoading, proposalsList, proposalsLoading, setStatus, setSearch} =
    useProposals(false, true);
  const changeStatua = (status: IStatus) => {
    setStatus(status);
  };
  const changeSearch = (e: React.FocusEvent<HTMLInputElement>) => {
    // e.target.value
    console.log(e);
    setSearch(e.target.value);
  };
  return (
    <div className="w-[720px] mx-auto flex flex-col pt-12 lg:pt-5 ">
      <StepBox title="common.timeLine">
        <div className="flex justify-between items-center pl-2 pt-4 pb-6">
          <Input
            className="w-[350px] h-[52px]"
            prepend={<FiSearch className="ml-4" size={28} />}
            append={<Filter status={status} changeStatua={changeStatua} />}
            placeholder="Search"
            onChange={changeSearch}
          />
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

export default Timeline;
