import classNames from "classnames";
import {useTranslation} from "react-i18next";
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
        isSelect ? "bg-border-color" : "",
        "px-3 py-1.5 block font-medium lg:w-full rounded text-left scroll-mr-3 first:ml-auto last:mr-auto whitespace-nowrap hover:bg-border-color cursor-pointer",
      )}
    >
      {t(value)}
    </li>
  );
};

export default StepItem;
