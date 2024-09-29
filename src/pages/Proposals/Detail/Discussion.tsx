import getUrlmetadata, {IUrlMetadata} from "@/utils/getUrlmetadata";
import {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
interface IDiscussion {
  url: string;
}
const Discussion = ({url}: IDiscussion) => {
  const {t} = useTranslation();
  const [websiteInfo, setWebsiteInfo] = useState<IUrlMetadata>({
    name: "",
    descript: "",
    logo: "",
  });
  useEffect(() => {
    const getInfo = async () => {
      const res = await getUrlmetadata(url);
      console.log("setWebsiteInfo", res);
      setWebsiteInfo(res);
    };
    if (url) {
      getInfo();
    }
  }, [url]);
  if (!url || url === "") {
    return null;
  }
  return (
    <div>
      <h3 className="mb-4 text-[16px] leading-[1.3em] flex items-center relative overflow-hidden">
        <div className="bg-primary-color w-1.5 h-1.5 rounded-full ml-[-3px] absolute"></div>
        <span className="px-5">{t("proposals.discussion")}</span>
      </h3>
      <a href={url} target="_bank" className="flex items-center gap-6 p-4 mx-5 border rounded-lg">
        {websiteInfo.logo && (
          <img
            width={32}
            height={32}
            className=" bg-white rounded w-8 h-8 flex-shrink-0"
            src={websiteInfo.logo}
            alt=""
          />
        )}
        <div className="flex flex-col truncate">
          <span className="truncate block">{websiteInfo?.name || ""}</span>
          <span className=" block text-secourd-text-color truncate">
            {websiteInfo?.descript || url}
          </span>
        </div>
      </a>
    </div>
  );
};

export default Discussion;
