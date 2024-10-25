import {useTranslation} from "react-i18next";

const LearMore2 = () => {
  const {t} = useTranslation();
  const openDoc = () => {
    window.location.href = "/";
  };
  return (
    <div className="h-full flex flex-col sm:flex-row items-center text-text-color gap-[14px]">
      {/* <span className=" text-sm">{t("home.learnMore")}</span> */}
      <div
        onClick={openDoc}
        className="text-base sm:text-sm cursor-pointer md:hover:text-primary-color"
      >
        {t("home.documentation")}
      </div>
    </div>
  );
};

export default LearMore2;
