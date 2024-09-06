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
    <ul className="flex items-center fixed min-h-[calc(100vh-60px)] lg:sticky top-[60px] inset-x-0 p-3 border-b z-10 bg-[rgba(119,139,255,0.06)] dark:bg-[#303447] lg:top-auto lg:inset-x-auto lg:p-0 lg:pr-5 lg:border-0 lg:flex-col gap-1 min-w-[169px] overflow-auto">
      <div>
        <div className="bg-[#D3D9E6] w-px h-full ml-[14px] absolute"></div>
        {stepList.map((item, index) => (
          <StepItem
            key={item.label}
            isSelect={currentStep === index}
            value={item.label}
            onClick={() => click(index)}
          />
        ))}
      </div>
    </ul>
  );
};

export default CreateAside;
