import {useTranslation} from "react-i18next";
import Button from "../library/Button";
import {useNavigate, useParams} from "react-router-dom";
import {useAccount} from "wagmi";
import {useConnectModal} from "@rainbow-me/rainbowkit";

const SendButton = () => {
  const params = useParams();
  const navigate = useNavigate();
  const {t} = useTranslation();
  const {isConnected} = useAccount();
  const {openConnectModal} = useConnectModal();

  const createProposal = () => {
    if (!isConnected) {
      openConnectModal && openConnectModal();
      return;
    }
    navigate(`/${params.id}/create`);
  };
  return (
    // <ToolTip anchor=".send_token" content={t("common.sendToken")}>
    <Button
      className="send_token bg-primary-color text-white min-w-[110px]"
      onClick={createProposal}
    >
      {t("dao.transfer")}
    </Button>
    // </ToolTip>
  );
};

export default SendButton;
