import classNames from "classnames";
import {PropsWithChildren} from "react";
import {useTranslation} from "react-i18next";

// import {useMediaQuery} from "usehooks-ts";
interface IStepBox {
  title: string;
  desc?: string;
  show?: boolean;
  bg?: string;
  img?: string;
  imgPosition?: string;
}
const StepBox = (props: PropsWithChildren<IStepBox>) => {
  const {t} = useTranslation();
  // const isPc = useMediaQuery("(min-width: 1012px)");
  const {title, desc, bg, img, imgPosition} = props;
  return (
    <div className={classNames("w-full h-[200px]  relative", bg ?? "bg-[#05090C]")}>
      <div className="lg:max-w-screen-xl relative z-10 pl-12 lg:pl-20 m-auto h-full flex flex-col justify-center">
        <span className="text-white text-4xl">{t(title)}</span>
        {desc ? <span className="text-white text-base opacity-70 mt-2">{t(desc)}</span> : <></>}
      </div>
      <img
        src={img}
        className={classNames(
          "h-full absolute right-0 top-0 object-cover object-left",
          imgPosition ?? "max-lg:object-[-200px]",
        )}
        alt=""
      />
    </div>
  );
};

export default StepBox;
