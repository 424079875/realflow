import {useNavigate} from "react-router-dom";
import Button from "../library/Button";
import {HiOutlineArrowNarrowLeft} from "react-icons/hi";

const BackButton = () => {
  const navigate = useNavigate();
  const back = () => {
    navigate(-1);
  };
  return (
    <Button buttonType="circle" onClick={back}>
      <span className="flex items-center justify-center">
        <HiOutlineArrowNarrowLeft size={20} />
      </span>
    </Button>
  );
};

export default BackButton;
