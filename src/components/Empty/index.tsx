import {NoData} from "@/utils/constants/assets";
import {useTranslation} from "react-i18next";

const Empty = ({tips}: {tips?: string}) => {
  const {t} = useTranslation();
  return (
    <div className="flex flex-col lg:pt-32 max-lg:pt-20 items-center justify-center w-full gap-2 text-text-color">
      <img src={NoData} width={156} alt="" />
      <span>{t(tips ? tips : "dao.empty")}</span>
    </div>
  );
};

export default Empty;
