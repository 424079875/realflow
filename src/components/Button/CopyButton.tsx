import Button from "../library/Button";
import {useTranslation} from "react-i18next";
import ToolTip from "../library/ToolTip";
import {HiOutlineDuplicate} from "react-icons/hi";
import copy from "@/utils/copy";
interface ICopyButton {
  text: string;
}
const CopyButton = ({text}: ICopyButton) => {
  const {t} = useTranslation();
  const copyText = () => {
    copy(text);
  };
  return (
    <ToolTip anchor=".copy_address" content={t("common.copyAddress")}>
      <Button buttonType="circle" className="copy_address" onClick={copyText}>
        <span className="flex items-center justify-center">
          <HiOutlineDuplicate size={20} />
        </span>
      </Button>
    </ToolTip>
  );
};

export default CopyButton;
