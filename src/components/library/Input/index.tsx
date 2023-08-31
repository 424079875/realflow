import classNames from "classnames";
import React, {AnchorHTMLAttributes, useEffect, useRef} from "react";
interface IInput extends AnchorHTMLAttributes<HTMLInputElement> {
  name?: string;
  defaultValue?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  disabled?: boolean;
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
    inputClassName = "",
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
        `block font-normal ring-0 outline-none text-text-color bg-border-color w-full ${inputClassName}`,
        disabled ? "cursor-not-allowed" : "cursor-auto",
        className,
      )}
      placeholder={placeholder}
      onBlurCapture={onBlurCapture}
      onChange={handleChange}
    />
  );
};

export default Input;
