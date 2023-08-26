import TitleBox from "../TitleBox";
import Button from "@/components/library/Button";
import {useTranslation} from "react-i18next";

const Started = () => {
  const {t} = useTranslation();
  return (
    <TitleBox title={t("home.started")}>
      <>
        <Button className="text-xs sm:text-sm">{t("home.explore")}</Button>
        <Button className="text-xs sm:text-sm">{t("home.create")}</Button>
      </>
    </TitleBox>
  );
};

export default Started;
