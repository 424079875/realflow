import Avatar from "@/components/library/Avatar";
import classNames from "classnames";
import {PropsWithChildren} from "react";
export interface IListItem {
  avatar: string;
  label: string;
  desc: string;
  value: string;
  balance?: string;
  disabled?: boolean;
  showRounded?: boolean;
  className?: string;
}
interface IListItemProps extends IListItem {
  onClick?: () => void;
}
const ListItem = (props: PropsWithChildren<IListItemProps>) => {
  const {avatar, label, desc, className = "", showRounded = true, onClick, children} = props;
  const handleClick = () => {
    onClick && onClick();
  };
  return (
    <div
      className={classNames("flex items-center justify-between cursor-pointer", className)}
      onClick={handleClick}
    >
      <div className="flex items-center gap-4">
        <Avatar image={avatar} rounded={showRounded} className=" flex-shrink-0" />
        <div className="w-full flex flex-col">
          <span className="text-text-color">{label}</span>
          <span className="text-sm">{desc}</span>
        </div>
      </div>
      {children}
    </div>
  );
};

export default ListItem;
