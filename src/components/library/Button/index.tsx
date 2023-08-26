import classNames from "classnames";
import {AnchorHTMLAttributes, PropsWithChildren, useMemo} from "react";
import {AiOutlineLoading3Quarters} from "react-icons/ai";
interface IButton extends AnchorHTMLAttributes<HTMLButtonElement> {
  disabled?: boolean;
  loading?: boolean;
  notPadding?: boolean;
}
const Button = (props: PropsWithChildren<IButton>) => {
  const {className = "", notPadding = false, disabled, loading, children, onClick} = props;
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || loading) return;
    onClick && onClick(e);
  };
  const padding = useMemo(() => {
    if (notPadding) return "";
    if (!notPadding && !loading) {
      return "sm:px-px-16px";
    }
    return "sm:px-3.5";
  }, [notPadding, loading]);
  return (
    <button
      onClick={handleClick}
      className={classNames(
        "rounded-full leading-[100%] border button h-[46px] outline-0 text-text-color focus-within:border-border-color bg-global-bg float-left w-[46px] sm:w-auto text-center",
        padding,
        className,
      )}
    >
      {loading ? <AiOutlineLoading3Quarters className="animate-loading" /> : children}
    </button>
  );
};

export default Button;
