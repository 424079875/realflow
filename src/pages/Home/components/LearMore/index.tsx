import TitleBox from "../TitleBox";
import {useTranslation} from "react-i18next";
import Button from "@/components/library/Button";

const LearMore = () => {
  const {t} = useTranslation();
  return (
    <TitleBox title={t("home.learnMore")}>
      <div>
        <Button className="text-xs sm:text-sm">{t("home.documentation")}</Button>
      </div>
    </TitleBox>
  );
};

export default LearMore;
