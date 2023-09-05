import Favorite from "@/components/DaoCard/Favorite";
import Button from "@/components/library/Button";
import ToolTip from "@/components/library/ToolTip";
import {HiOutlineCog} from "react-icons/hi";
import CreateButton from "../../../components/Button/CreateButton";

const ToolButtons = () => {
  return (
    <div className="absolute top-6 right-6 flex items-center gap-2">
      <CreateButton />
      <ToolTip style={{zIndex: 22}} position={"top"} content={"dao.edit"} anchor=".create_edit">
        <Button buttonType="circle" className="create_edit">
          <span className="flex items-center justify-center">
            <HiOutlineCog size={20} />
          </span>
        </Button>
      </ToolTip>
      <ToolTip
        style={{zIndex: 22}}
        position={"top"}
        content={"dao.favorites"}
        anchor=".create_favorite"
      >
        <Button buttonType="circle" className="create_favorite">
          <span className="flex items-center justify-center">
            <Favorite className=" !text-text-color" isFavorite={false} />
          </span>
        </Button>
      </ToolTip>
    </div>
  );
};

export default ToolButtons;
