import {useTranslation} from "react-i18next";
import ToolTip from "../library/ToolTip";
import Button from "../library/Button";
import {HiOutlineArrowSmUp} from "react-icons/hi";
import {useNavigate, useParams} from "react-router-dom";

const SendButton = () => {
  const params = useParams();
  const navigate = useNavigate();
  const {t} = useTranslation();
  const createProposal = () => {
    navigate(`/${params.id}/create`);
  };
  return (
    <ToolTip anchor=".send_token" content={t("common.sendToken")}>
      <Button buttonType="circle" className="send_token" onClick={createProposal}>
        <span className="flex items-center justify-center rotate-45">
          <HiOutlineArrowSmUp size={20} />
        </span>
      </Button>
    </ToolTip>
  );
};

export default SendButton;
