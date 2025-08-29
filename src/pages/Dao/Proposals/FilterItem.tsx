import {IStatus} from "@/type/proposals";
import {useTranslation} from "react-i18next";
import {BsFillCaretDownFill} from "react-icons/bs";
export interface IFilteItem {
  label: string;
  value?: IStatus;
  showDown?: boolean;
}

const FilterItem = ({label, showDown}: IFilteItem) => {
  const {t} = useTranslation();

  return (
    <div className="w-full flex items-center justify-between text-text-color">
      {/* <span className={classNames("block w-2 h-2 rounded-full", colorClassName)} /> */}
      {t(label)}
      {showDown && <BsFillCaretDownFill />}
    </div>
  );
};

export default FilterItem;
