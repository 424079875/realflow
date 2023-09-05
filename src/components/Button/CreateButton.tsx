import Button from "@/components/library/Button";
import ToolTip from "@/components/library/ToolTip";
import {HiOutlinePencilAlt} from "react-icons/hi";

const CreateButton = () => {
  return (
    <ToolTip
      style={{zIndex: 22}}
      position={"top"}
      content={"dao.newProposals"}
      anchor=".create_proposals"
    >
      <Button buttonType="circle" className="create_proposals">
        <span className="flex items-center justify-center">
          <HiOutlinePencilAlt size={20} />
        </span>
      </Button>
    </ToolTip>
  );
};

export default CreateButton;
