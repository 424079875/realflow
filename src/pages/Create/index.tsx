import {useAppSelector} from "@/store/hook";
// import Button from "@/components/library/Button";
// import {setCurrentStep} from "@/store/module/create";
import {useMemo} from "react";
import Profile from "./components/body/Profile";
// import Auths from "./components/body/Auths";
import StepBox from "./components/body/StepBox";
import {CreateBanner} from "@/utils/constants/assets";

export interface IStep {
  title: string;
  label: string;
  desc?: string;
}
const stepList: IStep[] = [
  {title: "create.profile.title", label: "release", desc: "release"},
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
const stepCompoents = [<Profile />];
const Create = () => {
  // const dispatch = useAppDispatch();
  const currentStep = useAppSelector((state) => state.create.currentStep);
  const currentPage = useMemo(() => {
    return stepCompoents[currentStep];
  }, [currentStep]);
  const currentStepInfo = useMemo(() => {
    return stepList[currentStep];
  }, [currentStep]);
  return (
    <div className="w-full grid gap-8 flex-col">
      <StepBox title={currentStepInfo.title} img={CreateBanner} imgPosition="object-left" />
      <div className="sm:max-w-screen-sm md:max-w-2xl w-full sm:mx-auto px-4 lg:px-6">
        {currentPage}
      </div>
    </div>
  );
};

export default Create;
