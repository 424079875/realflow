import {useTranslation} from "react-i18next";
import "./index.css";
const Slogon = () => {
  const {t} = useTranslation();
  return (
    <div className="w-full hero px-6 py-16 mx-auto">
      <div className="sm:max-w-screen-sm md:max-w-screen-md sm:mx-auto">
        <span className="block mono text-44 sm:w-[580px]">{t("home.title")}</span>
      </div>
    </div>
  );
};

export default Slogon;
