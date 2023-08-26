import classNames from "classnames";
import {AnchorHTMLAttributes, PropsWithChildren} from "react";
import {AiOutlineLoading3Quarters} from "react-icons/ai";
interface IButton extends AnchorHTMLAttributes<HTMLButtonElement> {
  disabled?: boolean;
  loading?: boolean;
}
const Button = (props: PropsWithChildren<IButton>) => {
  const {className = "", disabled, loading, children, onClick} = props;
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || loading) return;
    onClick && onClick(e);
  };
  return (
    <button
      onClick={handleClick}
      className={classNames(
        "rounded-full leading-[100%] border  button px-[20px] h-[46px] outline-0 text-text-color focus-within:border-border-color bg-global-bg float-left !px-0 w-[46px] sm:w-auto text-center",
        className,
        loading ? "sm:!px-3.5" : "sm:!px-px-16px",
      )}
    >
      {loading ? <AiOutlineLoading3Quarters className="animate-loading" /> : children}
    </button>
  );
};

export default Button;
