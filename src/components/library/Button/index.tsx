import classNames from "classnames";
import {AnchorHTMLAttributes, PropsWithChildren, useMemo} from "react";
import {AiOutlineLoading3Quarters} from "react-icons/ai";
interface IButton extends AnchorHTMLAttributes<HTMLButtonElement> {
  disabled?: boolean;
  buttonType?: "circle" | "defaut";
  loading?: boolean;
  notPadding?: boolean;
}
const Button = (props: PropsWithChildren<IButton>) => {
  const {
    buttonType = "defaut",
    className = "",
    notPadding = false,
    disabled,
    loading,
    children,
    onClick,
    onMouseEnter,
    onMouseLeave,
  } = props;
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || loading) return;
    onClick && onClick(e);
  };
  const padding = useMemo(() => {
    if (buttonType === "defaut") {
      if (notPadding) return "";
      if (!notPadding && !loading) {
        return "px-px-16px";
      }
      return "px-3.5";
    }
    return "";
  }, [notPadding, loading, buttonType]);
  const width = useMemo(() => {
    return buttonType === "circle" ? "w-[46px]" : "w-auto";
  }, [buttonType]);
  return (
    <button
      onClick={handleClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={classNames(
        "rounded-full leading-[100%] border button h-[46px] outline-0 text-text-color md:hover:bg-primary-color md:hover:text-white md:hover:border-transparent focus-within:border-border-color bg-global-bg float-left text-center",
        padding,
        width,
        className,
        disabled ? "text-border-color cursor-not-allowed" : "",
      )}
    >
      {loading ? (
        <span className="flex items-center justify-center">
          <AiOutlineLoading3Quarters className="animate-loading" />
        </span>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
