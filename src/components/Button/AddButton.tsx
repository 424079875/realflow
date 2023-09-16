import Button from "../library/Button";
import {HiOutlinePlusSm} from "react-icons/hi";
interface IAddButton {
  onClick?: () => void;
}
const AddButton = ({onClick}: IAddButton) => {
  return (
    <Button onClick={onClick} buttonType="circle">
      <span className=" flex items-center justify-center">
        <HiOutlinePlusSm size={20} />
      </span>
    </Button>
  );
};

export default AddButton;
