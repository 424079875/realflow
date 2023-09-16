import Button from "@/components/library/Button";
import ToolTip from "@/components/library/ToolTip";
import {HiOutlinePencilAlt} from "react-icons/hi";
import {useNavigate, useParams} from "react-router-dom";

const CreateButton = () => {
  const navigate = useNavigate();
  const params = useParams();
  const openCreateProposals = () => {
    navigate(`/${params.id}/create`);
  };
  return (
    <ToolTip
      style={{zIndex: 22}}
      position={"top"}
      content={"dao.newProposals"}
      anchor=".create_proposals"
    >
      <Button buttonType="circle" className="create_proposals" onClick={openCreateProposals}>
        <span className="flex items-center justify-center">
          <HiOutlinePencilAlt size={20} />
        </span>
      </Button>
    </ToolTip>
  );
};

export default CreateButton;
