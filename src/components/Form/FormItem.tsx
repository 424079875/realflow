import classNames from "classnames";
import {PropsWithChildren} from "react";
import {useTranslation} from "react-i18next";
interface IFormItem {
  label: string;
  isRequire?: boolean;
  className?: string;
  error?: boolean;
  errorMsg?: string;
}
const FormItem = (props: PropsWithChildren<IFormItem>) => {
  const {t} = useTranslation();
  const {
    label,
    isRequire = false,
    error = false,
    className = "",
    errorMsg = "create.vaildaMsg.stringError",
    children,
  } = props;
  return (
    <div className={classNames("relative mb-4", className)}>
      <div
        className={classNames(
          "px-[15px] py-[7px] border bg-border-color rounded-lg",
          error ? " border-border-error text-error" : "",
        )}
      >
        <span>{`${t(label)} ${isRequire ? "*" : ""}`}</span>
        {children}
      </div>
      {error && <span className="block pt-1 text-error">{t(errorMsg)}</span>}
    </div>
  );
};

export default FormItem;
