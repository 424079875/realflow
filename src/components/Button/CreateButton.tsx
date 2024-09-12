import Button from "@/components/library/Button";
import ToolTip from "@/components/library/ToolTip";
import {useAppDispatch} from "@/store/hook";
import {setTranstionList} from "@/store/module/proposals";
import {IoIosAdd} from "react-icons/io";
import {useNavigate, useParams} from "react-router-dom";

const CreateButton = () => {
  const navigate = useNavigate();
  const params = useParams();
  const dispatch = useAppDispatch();
  const openCreateProposals = () => {
    dispatch(setTranstionList([]));
    navigate(`/${params.id}/create`);
  };
  return (
    <ToolTip
      style={{zIndex: 22}}
      position={"top"}
      content={"dao.newProposals"}
      anchor=".create_proposals"
    >
      <Button
        className="create_proposals h-[52px] border-primary-color rounded-xl !text-primary-color hover:!text-white"
        onClick={openCreateProposals}
      >
        <span className="flex items-center justify-center ">
          <IoIosAdd size={20} />
          <span>New proposal</span>
        </span>
      </Button>
    </ToolTip>
  );
};

export default CreateButton;
