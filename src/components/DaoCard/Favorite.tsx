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
      className={classNames("text-favorite hover:text-text-color", className)}
      onClick={handleClick}
    >
      {isFavorite ? <HiStar size={20} /> : <HiOutlineStar size={20} />}
    </div>
  );
};

export default Favorite;
