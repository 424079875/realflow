import Button from "../library/Button";
import {useTranslation} from "react-i18next";
import ToolTip from "../library/ToolTip";
import {HiOutlineDuplicate} from "react-icons/hi";
import copy from "@/utils/copy";
import {AnchorHTMLAttributes} from "react";
interface ICopyButton extends AnchorHTMLAttributes<HTMLDivElement> {
  text: string;
}
const CopyButton = (props: ICopyButton) => {
  const {t} = useTranslation();
  const {text, className = ""} = props;
  const copyText = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    e.preventDefault();
    copy(text);
  };
  return (
    <ToolTip anchor=".copy_address" content={t("common.copyAddress")}>
      <Button buttonType="circle" className={`copy_address ${className}`} onClick={copyText}>
        <span className="flex items-center justify-center">
          <HiOutlineDuplicate size={20} />
        </span>
      </Button>
    </ToolTip>
  );
};

export default CopyButton;
