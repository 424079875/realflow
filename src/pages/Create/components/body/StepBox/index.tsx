import {PropsWithChildren} from "react";
import {useTranslation} from "react-i18next";
import {useMediaQuery} from "usehooks-ts";
interface IStepBox {
  title: string;
  desc?: string;
  show?: boolean;
}
const StepBox = (props: PropsWithChildren<IStepBox>) => {
  const {t} = useTranslation();
  const isPc = useMediaQuery("(min-width: 1012px)");
  const {title, desc, children, show} = props;
  return (
    <div className="w-full flex flex-col md:pt-12 lg:pt-5 ">
      <div className={`flex ${show || isPc ? "" : "hidden"}`}>
        <div className="w-1 h-auto bg-primary-color"></div>
        <div className="px-3.5 py-4 bg-white dark:bg-[#262B47]">
          <div className=" font-semibold text-text-color text-lg">{t(title)}</div>
          {desc && <p className=" pt-2">{t(desc)}</p>}
        </div>
      </div>
      <>{children}</>
    </div>
  );
};

export default StepBox;
