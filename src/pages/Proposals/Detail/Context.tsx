import Button from "@/components/library/Button";
import MarkdownRead from "@/components/Markdwon/MarkdownRead";
import copy from "@/utils/copy";
import formateAddress from "@/utils/formate/formateAddress";
import {useTranslation} from "react-i18next";
import {IoShareSocial} from "react-icons/io5";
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
      <h3 className="mb-4 px-5 text-2xl leading-[1.3em]">{title}</h3>
      <div className="mb-6 px-5 text-sm text-heading flex items-center justify-between">
        <span>
          {t("setting.address")}: {formateAddress(address)}
        </span>
        <div>
          <Button
            buttonType="circle"
            className="w-auto h-auto border-none !bg-transparent md:hover:!text-primary-color"
            onClick={() => copy(window.location.href, t("common.copySuc"))}
          >
            <span className="flex items-center justify-center gap-2">
              <IoShareSocial size={20} />
              {t("proposals.detail.share")}
            </span>
          </Button>
        </div>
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
