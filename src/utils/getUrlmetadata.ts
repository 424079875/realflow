import {IWebsiteInfo} from "@/type/iframely";
import axios from "axios";
export interface IUrlMetadata {
  logo: string;
  name: string;
  descript: string;
}
export default async (url: string) => {
  const websiteInfo: IUrlMetadata = {
    logo: "",
    name: "",
    descript: "",
  };
  if (!url) return websiteInfo;
  const key = import.meta.env.VITE_IFRAMELY_API_KEY;
  const iframelyUrl = `https://cdn.iframe.ly/api/iframely?url=${encodeURI(url)}&api_key=${key}`;
  const res = await axios.get(iframelyUrl);
  const info = res.data as IWebsiteInfo;
  //console.log("res12", res.data);
  websiteInfo.logo = info.links.icon[0].href;
  websiteInfo.name = info.meta.title;
  websiteInfo.descript = info.meta.description;
  return websiteInfo;
};
