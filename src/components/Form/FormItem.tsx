import classNames from "classnames";
import {PropsWithChildren} from "react";
import {useTranslation} from "react-i18next";
interface IFormItem {
  label: string;
  isRequire?: boolean;
  className?: string;
  isTranslation?: boolean;
  error?: boolean;
  errorMsg?: string;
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
  } = props;
  return (
    <div className={classNames("mb-6 flex-1", className)}>
      <p className="text-[12px] mb-2">{`${t(label)} ${isRequire ? "*" : ""}`}</p>
      <div
        className={classNames(
          "relative border border-nav-bg",
          error ? " border-border-error text-error" : "",
        )}
      >
        {children}
      </div>
      {error && (
        <span className="block pt-1 text-error">{isTranslation ? t(errorMsg) : errorMsg}</span>
      )}
    </div>
  );
};

export default FormItem;
