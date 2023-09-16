import Favorite from "@/components/DaoCard/Favorite";
import Button from "@/components/library/Button";
import ToolTip from "@/components/library/ToolTip";
// import { HiOutlineCog } from "react-icons/hi";
import CreateButton from "../../../components/Button/CreateButton";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {IFavorite, addFavorite, removeFavorite} from "@/store/module/favorite";

const ToolButtons = ({daoId, avatar}: {daoId: string; avatar: string}) => {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector((state) => state.favorite.list);
  const changeFavorite = () => {
    //console.log("changeFavorite");
    const favoritesTemp = JSON.parse(JSON.stringify(favorites)) as IFavorite[];
    const index = favoritesTemp.findIndex((item) => item.id === daoId);
    const obj = {
      id: daoId,
      avatar: avatar,
    };
    if (index !== -1) {
      dispatch(removeFavorite(obj));
    } else {
      dispatch(addFavorite(obj));
    }
  };
  return (
    <div className="absolute top-6 right-6 flex items-center gap-2">
      <CreateButton />
      {/* <ToolTip style={{ zIndex: 22 }} position={"top"} content={"dao.edit"} anchor=".create_edit">
        <Button buttonType="circle" className="create_edit">
          <span className="flex items-center justify-center">
            <HiOutlineCog size={20} />
          </span>
        </Button>
      </ToolTip> */}
      <ToolTip
        style={{zIndex: 22}}
        position={"top"}
        content={"dao.favorites"}
        anchor=".create_favorite"
      >
        <Button buttonType="circle" className="create_favorite" onClick={changeFavorite}>
          <span className="flex items-center justify-center">
            <Favorite
              className=" !text-text-color"
              isFavorite={favorites.findIndex((item) => item.id === daoId) !== -1}
              onClick={changeFavorite}
            />
          </span>
        </Button>
      </ToolTip>
    </div>
  );
};

export default ToolButtons;
