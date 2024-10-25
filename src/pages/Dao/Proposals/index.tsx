import Filter from "./Filter";
import CreateButton from "../../../components/Button/CreateButton";
import useProposals from "../hook/useProposals";
import {IStatus} from "@/type/proposals";
import ProposalList from "../Components/ProposalList";
import StepBox from "@/pages/Create/components/body/StepBox";
import Input from "@/components/library/Input";
import {FiSearch} from "react-icons/fi";
import {useTranslation} from "react-i18next";

const Proposals = () => {
  const {t} = useTranslation();
  const {status, voteLoading, proposalsList, proposalsLoading, setStatus, setSearch} =
    useProposals();
  const changeStatua = (status: IStatus) => {
    setStatus(status);
  };
  const changeSearch = (e: React.FocusEvent<HTMLInputElement>) => {
    // e.target.value
    setSearch(e.target.value);
  };
  return (
    <div className="flex-1 w-full max-w-[720px]">
      <StepBox title="dao.aside.proposals">
        <div className="flex justify-between items-center pl-2 pt-4 pb-6 gap-2">
          <Input
            className="md:w-[350px] h-[52px]"
            prepend={<FiSearch className="ml-4" size={28} />}
            append={<Filter status={status} changeStatua={changeStatua} />}
            placeholder={t("common.search")}
            onChange={changeSearch}
          />
          <div className=" flex items-center gap-2">
            {/* <VoteButton loading={voteLoading} voteCount={voteCount} symbol="" /> */}
            <CreateButton />
          </div>
        </div>
        {/* <Tab tab="dao.proposalsTitle"> */}
        <ProposalList voteLoading={voteLoading} loading={proposalsLoading} list={proposalsList} />
        {/* </Tab> */}
      </StepBox>
    </div>
  );
};

export default Proposals;
