import {IStatus} from "@/type/proposals";
import {useTranslation} from "react-i18next";
import {BsFillCaretDownFill} from "react-icons/bs";
export interface IFilteItem {
  label: string;
  value?: IStatus;
}

const FilterItem = ({label, value}: IFilteItem) => {
  const {t} = useTranslation();
  // const colorClassName = useMemo(() => {
  //   if (value === "Any") return "bg-blue-500";
  //   if (value === "Pending") return "bg-orange-500";
  //   if (value === "Active") return "bg-green-500";
  //   if (value === "Closed") return "bg-red-500";
  // }, [value]);
  return (
    <div className="flex items-center gap-2 text-text-color">
      {/* <span className={classNames("block w-2 h-2 rounded-full", colorClassName)} /> */}
      {t(label)}
      {!value && <BsFillCaretDownFill />}
    </div>
  );
};

export default FilterItem;
