import {useConnectModal} from "@rainbow-me/rainbowkit";
import TitleBox from "../TitleBox";
import Button from "@/components/library/Button";
import {useTranslation} from "react-i18next";
import {useNavigate} from "react-router-dom";
import {useAccount} from "wagmi";

const Started = () => {
  const navigate = useNavigate();
  const {t} = useTranslation();
  const {isConnected} = useAccount();
  const {openConnectModal} = useConnectModal();
  const toCreate = () => {
    if (!isConnected) {
      openConnectModal && openConnectModal();
      return;
    }
    openPage("/create");
  };
  const openPage = (path: string) => {
    navigate(path);
  };
  return (
    <TitleBox title={t("home.started")}>
      <>
        <Button onClick={() => openPage("/explore")} className="text-xs sm:text-sm">
          {t("home.explore")}
        </Button>
        <Button onClick={toCreate} className="text-xs sm:text-sm">
          {t("home.create")}
        </Button>
      </>
    </TitleBox>
  );
};

export default Started;
