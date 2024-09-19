import MarkdownRead from "@/components/Markdwon/MarkdownRead";
import formateAddress from "@/utils/formate/formateAddress";
import {useTranslation} from "react-i18next";
interface IProposalsContext {
  title: string;
  address: string;
  content: string;
}
const ProposalsContext = (props: IProposalsContext) => {
  const {title, content, address} = props;
  const {t} = useTranslation();

  return (
    <div className=" pb-6 w-full overflow-auto">
      <h3 className="mb-2 px-5 text-[16px] leading-[1.3em]">{title}</h3>
      <div className="mb-6 px-5 text-sm text-heading ">
        <span>
          {t("setting.address")}: {formateAddress(address)}
        </span>
      </div>
      <h3 className="mb-2 text-[16px] leading-[1.3em] flex items-center relative">
        <div className="bg-primary-color w-1.5 h-1.5 rounded-full ml-[-3px] absolute"></div>
        <span className="px-5">{t("create.profile.about")}</span>
      </h3>
      <div className="px-5">
        <MarkdownRead markdown={content} />
      </div>
    </div>
  );
};

export default ProposalsContext;
