import {useTranslation} from "react-i18next";
const lngs = {
  en: {nativeName: "English"},
  zh: {nativeName: "中文"},
};
const Home = () => {
  const {t, i18n} = useTranslation();
  return (
    <div className=" w-full h-12 bg-green-400 text-white">
      <select
        onChange={(evt) => {
          i18n.changeLanguage(evt.target.value);
        }}
      >
        {Object.keys(lngs).map((lng) => (
          <option
            key={lng}
            value={lng}
            label={lngs[lng as "en" | "zh"].nativeName}
            style={{fontWeight: i18n.resolvedLanguage === lng ? "bold" : "normal"}}
          />
        ))}
      </select>
      <div>{t("home.slogan")}</div>
    </div>
  );
};

export default Home;
