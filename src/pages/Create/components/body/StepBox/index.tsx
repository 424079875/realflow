import {PropsWithChildren} from "react";
import {useTranslation} from "react-i18next";
interface IStepBox {
  title: string;
  desc?: string;
}
const StepBox = (props: PropsWithChildren<IStepBox>) => {
  const {t} = useTranslation();
  const {title, desc, children} = props;
  return (
    <div className="w-full flex flex-col pt-12 lg:pt-5 ">
      <div className="flex mb-6 ">
        <div className="w-1 h-full bg-primary-color"></div>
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
