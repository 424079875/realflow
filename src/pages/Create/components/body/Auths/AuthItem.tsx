import classNames from "classnames";
import {ReactNode} from "react";
interface IAuthItem {
  icon: ReactNode;
  label: string;
  desc: string;
  disabled?: boolean;
}
const AuthItem = (props: IAuthItem) => {
  const {icon, label, desc, disabled = false} = props;
  return (
    <div
      className={classNames(
        "flex flex-col md:flex-row rounded-lg border cursor-pointer w-full text-left items-stretch overflow-hidden",
        disabled && "opacity-50 !cursor-not-allowed",
      )}
    >
      <div className="flex items-center justify-center min-h-[40px] bg-border-color">{icon}</div>
      <div className="px-6 py-4">
        <h4 className="py-1">{label}</h4>
        <div className="text-ellipsis">{desc}</div>
      </div>
    </div>
  );
};

export default AuthItem;
