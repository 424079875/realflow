import Filter from "@/pages/Dao/Proposals/Filter";
import useProposals from "@/pages/Dao/hook/useProposals";
import {IStatus} from "@/type/proposals";
import ProposalList from "@/pages/Dao/Components/ProposalList";
import StepBox from "@/pages/Create/components/body/StepBox";
import Input from "@/components/library/Input";
import {FiSearch} from "react-icons/fi";
import {useTranslation} from "react-i18next";

const Timeline = () => {
  const {t} = useTranslation();
  const {status, voteLoading, proposalsList, proposalsLoading, setStatus, setSearch} =
    useProposals(true);
  const changeStatua = (status: IStatus) => {
    setStatus(status);
  };
  const changeSearch = (e: React.FocusEvent<HTMLInputElement>) => {
    // e.target.value
    console.log(e);
    setSearch(e.target.value);
  };
  return (
    <div className="md:w-[720px] mx-auto flex flex-col md:pt-12 max-md:px-4">
      <StepBox title="common.timeLine">
        <div className="flex justify-between items-center pl-2 pt-4 pb-6">
          <Input
            className="w-[350px] h-[52px]"
            prepend={<FiSearch className="ml-4" size={28} />}
            append={<Filter status={status} changeStatua={changeStatua} />}
            placeholder={t("common.search")}
            onChange={changeSearch}
          />
        </div>
        {/* <Tab tab="dao.proposalsTitle"> */}
        <ProposalList voteLoading={voteLoading} loading={proposalsLoading} list={proposalsList} />
        {/* </Tab> */}
      </StepBox>
    </div>
  );
};

export default Timeline;
