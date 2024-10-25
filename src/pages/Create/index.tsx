import {useAppSelector} from "@/store/hook";
import Aside from "./components/Aside";
// import Button from "@/components/library/Button";
// import {setCurrentStep} from "@/store/module/create";
import {useMemo} from "react";
import Profile from "./components/body/Profile";
import Strategies from "./components/body/Strategies";
// import Auths from "./components/body/Auths";
import Proposal from "./components/body/Proposal";
import Voting from "./components/body/Voting";
import Controller from "./components/body/Controller";
import StepBox from "./components/body/StepBox";
import Creading from "./components/Creading";
export interface IStep {
  title: string;
  label: string;
  desc?: string;
}
const stepList: IStep[] = [
  {title: "create.profile.title", label: "create.profile.label"},
  // {title: "create.network.title", label: "create.network.label"},
  {
    title: "create.strategies.title",
    label: "create.strategies.label",
    desc: "create.strategies.desc",
  },
  // {title: "create.auths.title", label: "create.auths.label", desc: "create.auths.desc"},
  {title: "create.proposal.title", label: "create.proposal.label", desc: "create.proposal.desc"},
  // {title: "create.execution.title", label: "create.execution.label", desc: "create.execution.desc"},
  {title: "create.voting.title", label: "create.voting.label"},
  {title: "create.controller.title", label: "create.controller.label"},
];
const stepCompoents = [
  <Profile />,
  // <Network />,
  <Strategies />,
  // <Auths />,
  <Proposal />,
  // <Executions />,
  <Voting />,
  <Controller />,
];
const Create = () => {
  // const dispatch = useAppDispatch();
  const currentStep = useAppSelector((state) => state.create.currentStep);
  const isCreading = useAppSelector((state) => state.create.isCreading);
  const currentPage = useMemo(() => {
    return stepCompoents[currentStep];
  }, [currentStep]);
  const currentStepInfo = useMemo(() => {
    return stepList[currentStep];
  }, [currentStep]);
  return (
    <div className="sm:max-w-screen-sm md:max-w-screen-md sm:mx-auto px-6">
      <div className="w-full md:flex gap-8">
        {isCreading ? (
          <StepBox title="create.creating.title" show desc="create.creating.tips">
            <Creading />
          </StepBox>
        ) : (
          <>
            <Aside stepList={stepList} />
            <StepBox title={currentStepInfo.title} desc={currentStepInfo.desc}>
              <div className="mb-6"></div>
              {currentPage}
            </StepBox>
          </>
        )}
      </div>
    </div>
  );
};

export default Create;
