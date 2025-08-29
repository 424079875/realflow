import {useTranslation} from "react-i18next";
import Button from "@/components/library/Button";
import {useMemo} from "react";
import {Message} from "@/utils/toast";
import classNames from "classnames";
interface IFormButton {
  nextText?: string;
  isNext: boolean;
  loading?: boolean;
  classNmae?: string;
  isTrasnlation?: boolean;
  tips?: string;
  disabled?: boolean;
  handleNext?: () => void;
  beforeNext?: () => void;
}
const FormButton = (props: IFormButton) => {
  const {
    isNext,
    nextText,
    classNmae = "",
    disabled = false,
    loading = false,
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
    if (disabled || loading) return;
    if (handleNext) {
      return handleNext();
    }
    beforeNext && beforeNext();
  };
  return (
    <Button
      className={classNames(
        "w-[440px] h-[42px] rounded-xl bg-gradient-to-r from-[#040CAF] to-[#6A71FF] border-none text-white",
        !isNext ? "!bg-btn-disabled-color md:hover:!bg-btn-disabled-color opacity-60" : "",
        classNmae,
      )}
      loading={loading}
      disabled={disabled}
      onClick={onNext}
    >
      {t(nextText ? nextText : "create.nextButton")}
    </Button>
  );
};

export default FormButton;
