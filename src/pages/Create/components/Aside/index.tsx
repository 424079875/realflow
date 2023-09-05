import {useAppDispatch, useAppSelector} from "@/store/hook";
import {IStep} from "../../index";
import StepItem from "./StepItem";
import {setCurrentStep} from "@/store/module/create";

interface ICreateAside {
  stepList: IStep[];
}
const CreateAside = (props: ICreateAside) => {
  const dispatch = useAppDispatch();
  const currentStep = useAppSelector((state) => state.create.currentStep);
  const maxNextStep = useAppSelector((state) => state.create.maxNextStep);
  const {stepList} = props;
  const click = (index: number) => {
    if (index <= maxNextStep) {
      dispatch(setCurrentStep(index));
    }
  };
  return (
    <ul className="flex fixed lg:sticky top-[72px] inset-x-0 p-3 border-b z-10 bg-global-bg lg:top-auto lg:inset-x-auto lg:p-0 lg:pr-5 lg:border-0 lg:flex-col gap-1 min-w-[180px] overflow-auto">
      {stepList.map((item, index) => (
        <StepItem
          key={item.label}
          isSelect={currentStep === index}
          value={item.label}
          onClick={() => click(index)}
        />
      ))}
    </ul>
  );
};

export default CreateAside;
