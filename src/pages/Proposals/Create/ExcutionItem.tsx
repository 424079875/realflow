import classNames from "classnames";
import {ReactNode} from "react";
import {useTranslation} from "react-i18next";

interface IExcutionItem {
  icon: ReactNode;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  lab: any;
  className?: string;
  afterChildred?: ReactNode;
  bottomChildren?: ReactNode;
  onClick?: () => void;
  useTrasnlation?: boolean;
  showBorder?: boolean;
}
const ExcutionItem = (props: IExcutionItem) => {
  const {t} = useTranslation();
  const {
    icon,
    lab,
    className = "",
    showBorder = true,
    afterChildred,
    bottomChildren,
    useTrasnlation = true,
    onClick,
  } = props;
  //console.log("lab", lab);
  return (
    <>
      <div
        className={classNames(
          "w-full text-left rounded-lg px-6 py-4 mt-2  text-text-color space-x-2 flex-auto flex justify-between items-center gap-2 cursor-pointer",
          showBorder && "border",
          className,
        )}
        onClick={onClick}
      >
        <div className="flex items-center gap-2">
          {/* <HiOutlineChip size={20} /> */}
          {icon}
          {/* <span>{t("proposals.create.timeExcution")}</span> */}
          <span>{useTrasnlation ? t(lab) : lab}</span>
        </div>
        {afterChildred}
      </div>
      {bottomChildren}
    </>
  );
};

export default ExcutionItem;
