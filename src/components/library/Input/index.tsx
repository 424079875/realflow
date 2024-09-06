import classNames from "classnames";
import React, {AnchorHTMLAttributes, useEffect, useRef} from "react";
interface IInput extends AnchorHTMLAttributes<HTMLInputElement> {
  name?: string;
  defaultValue?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  disabled?: boolean;
  error?: boolean;
  inputClassName?: string;
}
const Input = (props: IInput) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const {
    type = "text",
    name = "",
    placeholder,
    onChange,
    className = "",
    defaultValue = "",
    disabled = false,
    error = false,
    onBlurCapture,
    ...reset
  } = props;
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.value = defaultValue;
    }
  }, [defaultValue]);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange && onChange(e);
  };
  return (
    <input
      type={type}
      name={name}
      disabled={disabled}
      ref={inputRef}
      {...reset}
      className={classNames(
        `block font-normal p-4 ring-0 outline-none  text-text-color w-full border border-transparent focus:border-primary-color rounded-xl bg-nav-bg shadow-orange-50`,
        disabled ? "cursor-not-allowed" : "cursor-auto",
        error ? "border-border-error focus:border-border-error text-error" : "",
        className,
      )}
      placeholder={placeholder}
      onBlurCapture={onBlurCapture}
      onChange={handleChange}
    />
  );
};

export default Input;
