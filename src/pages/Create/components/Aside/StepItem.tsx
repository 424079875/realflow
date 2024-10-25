import classNames from "classnames";
import {useTranslation} from "react-i18next";
import {CreateStepActive, CreateStep} from "@/utils/constants/assets";
interface IStepItem {
  isSelect: boolean;
  value: string;
  onClick?: () => void;
}

const StepItem = (props: IStepItem) => {
  const {isSelect, value, onClick} = props;
  const {t} = useTranslation();
  const click = () => {
    onClick && onClick();
  };
  return (
    <li
      onClick={click}
      className={classNames(
        isSelect ? "text-primary-color" : "",
        "mt-14 flex items-center font-medium font text-[14px] lg:w-full rounded text-left scroll-mr-3 first:ml-auto last:mr-auto whitespace-nowrap md:hover:text-primary-color cursor-pointer relative z-10",
      )}
    >
      <img
        src={isSelect ? CreateStepActive : CreateStep}
        className="w-[29px] h-[29px] mr-1.5"
        alt=""
      />
      <span>{t(value)}</span>
    </li>
  );
};

export default StepItem;
