import {useTranslation} from "react-i18next";
import Button from "@/components/library/Button";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setCurrentStep, setMaxNextStep} from "@/store/module/create";
import {useMemo} from "react";
import {Message} from "@/utils/toast";
import classNames from "classnames";
interface IFormButton {
  nextText?: string;
  isNext: boolean;
  classNmae?: string;
  isTrasnlation?: boolean;
  tips?: string;
  disabled?: boolean;
  handleNext?: () => void;
  beforeNext?: () => void;
}
const FormButton = (props: IFormButton) => {
  const dispatch = useAppDispatch();
  const currentStep = useAppSelector((state) => state.create.currentStep);
  const {
    isNext,
    nextText,
    classNmae = "",
    disabled = false,
    isTrasnlation = true,
    tips = "create.reuqire",
    handleNext,
    beforeNext,
  } = props;
  const {t} = useTranslation();
  const tipsMessage = useMemo(() => {
    if (isTrasnlation) {
      return t(tips);
    }
    return tips;
  }, [isTrasnlation, tips, t]);
  const onNext = () => {
    //console.log("123123");
    if (!isNext) return Message.error(tipsMessage);
    if (disabled) return;
    if (handleNext) {
      return handleNext();
    }
    beforeNext && beforeNext();
    dispatch(setCurrentStep(currentStep + 1));
    dispatch(setMaxNextStep(currentStep + 1));
  };
  return (
    <Button
      className={classNames(
        "min-w-[152px] h-[56px] rounded-xl bg-primary-color border-none text-white",
        !isNext ? "!bg-btn-disabled-color md:hover:!bg-btn-disabled-color" : "",
        classNmae,
      )}
      disabled={disabled}
      onClick={onNext}
    >
      {t(nextText ? nextText : "create.nextButton")}
    </Button>
  );
};

export default FormButton;
