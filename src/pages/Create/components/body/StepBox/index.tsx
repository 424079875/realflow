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
    <div className="w-full flex flex-col pt-12 lg:pt-0">
      <div className="pb-6">
        <h3 className=" font-semibold text-text-color text-lg">{t(title)}</h3>
        {desc && <p className=" pt-2">{t(desc)}</p>}
      </div>
      <>{children}</>
    </div>
  );
};

export default StepBox;
