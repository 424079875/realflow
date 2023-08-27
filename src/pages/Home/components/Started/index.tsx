import TitleBox from "../TitleBox";
import Button from "@/components/library/Button";
import {useTranslation} from "react-i18next";
import {useNavigate} from "react-router-dom";

const Started = () => {
  const navigate = useNavigate();
  const {t} = useTranslation();
  const openPage = (path: string) => {
    navigate(path);
  };
  return (
    <TitleBox title={t("home.started")}>
      <>
        <Button onClick={() => openPage("/explore")} className="text-xs sm:text-sm">
          {t("home.explore")}
        </Button>
        <Button onClick={() => openPage("/create")} className="text-xs sm:text-sm">
          {t("home.create")}
        </Button>
      </>
    </TitleBox>
  );
};

export default Started;
