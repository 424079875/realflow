import classNames from "classnames";
import {PropsWithChildren} from "react";
import {useTranslation} from "react-i18next";
import ToolTip from "../library/ToolTip";
import {FaRegCircleQuestion} from "react-icons/fa6";
interface IFormItem {
  label?: string;
  isRequire?: boolean;
  className?: string;
  isTranslation?: boolean;
  error?: boolean;
  errorMsg?: string;
  tipText?: string;
}
const FormItem = (props: PropsWithChildren<IFormItem>) => {
  const {t} = useTranslation();
  const {
    label,
    isRequire = false,
    isTranslation = true,
    error = false,
    className = "",
    errorMsg = "create.vaildaMsg.stringError",
    children,
    tipText = "",
  } = props;
  return (
    <div className={classNames("mb-6 flex-1 flex", className)}>
      <div className="flex items-center justify-start gap-2 max-w-[105px] w-full pr-3">
        {label && <p className="text-sm text-[#303132]">{`${t(label)} ${isRequire ? "*" : ""}`}</p>}
        {tipText && (
          <ToolTip
            className="max-w-xs"
            anchor={`.faRegCircleQuestion_${tipText.replace(/./g, "_")}`}
            content={t(tipText)}
          >
            <FaRegCircleQuestion
              className={`faRegCircleQuestion_${tipText.replace(/./g, "_")}`}
              size={16}
            />
          </ToolTip>
        )}
      </div>
      <div className="w-full">
        {children && (
          <div
            className={classNames(
              "relative w-full",
              error ? " border-border-error text-error" : "",
            )}
          >
            {children}
          </div>
        )}
        {error && (
          <span className="block pt-1 text-error text-xs absolute">
            {isTranslation ? t(errorMsg) : errorMsg}
          </span>
        )}
      </div>
    </div>
  );
};

export default FormItem;
