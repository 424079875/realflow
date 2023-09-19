import getUrlmetadata, {IUrlMetadata} from "@/utils/getUrlmetadata";
import {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import {HiOutlineChatAlt} from "react-icons/hi";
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
      //console.log("res", res);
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
      <div className="flex items-center gap-2 text-text-color pb-4">
        <HiOutlineChatAlt size={20} />
        <span>{t("proposals.discussion")}</span>
      </div>
      <a href={url} target="_bank" className="flex items-center gap-6 p-6 mb-5 border rounded-lg">
        <img
          width={32}
          height={32}
          className=" bg-white rounded w-8 h-8 flex-shrink-0"
          src={websiteInfo.logo}
          alt=""
        />
        <div className="flex flex-col truncate">
          <span className="truncate block">{websiteInfo.name}</span>
          <span className=" block text-secourd-text-color truncate">{websiteInfo.descript}</span>
        </div>
      </a>
    </div>
  );
};

export default Discussion;
