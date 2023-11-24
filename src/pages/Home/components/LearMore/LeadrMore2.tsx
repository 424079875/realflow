import {useTranslation} from "react-i18next";
import Button from "@/components/library/Button";

const LearMore2 = () => {
  const {t} = useTranslation();
  const openDoc = () => {
    window.location.href = "https://snapoll-wiki.gitbook.io/snapoll-academy/";
  };
  return (
    <div className="flex flex-col sm:flex-row items-center text-text-color gap-[14px]">
      <span className=" text-sm">{t("home.learnMore")}</span>
      <Button
        onClick={openDoc}
        notPadding
        className="text-xs sm:text-sm !h-[26px] border-text-color px-2"
      >
        {t("home.documentation")}
      </Button>
    </div>
  );
};

export default LearMore2;
