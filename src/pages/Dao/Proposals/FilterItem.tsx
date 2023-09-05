import classNames from "classnames";
import {useMemo} from "react";
import {useTranslation} from "react-i18next";

export interface IFilteItem {
  label: string;
  value: IStatus;
}
export type IStatus = "any" | "pending" | "active" | "close";

const FilterItem = ({label, value}: IFilteItem) => {
  const {t} = useTranslation();
  const colorClassName = useMemo(() => {
    if (value === "any") return "bg-blue-500";
    if (value === "pending") return "bg-orange-500";
    if (value === "active") return "bg-green-500";
    if (value === "close") return "bg-red-500";
  }, [value]);
  return (
    <div className="flex items-center gap-2 text-text-color">
      <span className={classNames("block w-2 h-2 rounded-full", colorClassName)} />
      {t(label)}
    </div>
  );
};

export default FilterItem;
