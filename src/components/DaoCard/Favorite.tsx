import classNames from "classnames";
import React from "react";
import {HiOutlineStar, HiStar} from "react-icons/hi";
interface IFavorite {
  isFavorite: boolean;
  className?: string;
  onClick?: () => void;
}
const Favorite = (props: IFavorite) => {
  const {isFavorite, className = "", onClick} = props;
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.preventDefault();
    onClick && onClick();
  };
  return (
    <div
      className={classNames("text-favorite md:hover:text-themeColor", className)}
      onClick={handleClick}
    >
      {isFavorite ? <HiStar size={22} className="text-themeColor" /> : <HiOutlineStar size={22} />}
    </div>
  );
};

export default Favorite;
