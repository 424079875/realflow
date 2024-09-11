import classNames from "classnames";
import React, {AnchorHTMLAttributes, useEffect, useRef, useState} from "react";

interface IInput extends AnchorHTMLAttributes<HTMLInputElement> {
  name?: string;
  defaultValue?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onBlurCapture?: React.FocusEventHandler<HTMLInputElement>;
  disabled?: boolean;
  error?: boolean;
  inputClassName?: string;
  unit?: string;
  prepend?: React.ReactNode;
  append?: React.ReactNode;
}
const Input = (props: IInput) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isFocus, setIsFocus] = useState<boolean>(false);
  const {
    type = "text",
    name = "",
    placeholder,
    onChange,
    className = "",
    defaultValue = "",
    disabled = false,
    error = false,
    unit = "",
    prepend,
    append,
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
  const handleBlurCapture = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocus(false);
    onBlurCapture && onBlurCapture(e);
  };
  const onFocusCapture = () => {
    setIsFocus(true);
  };
  return (
    <div
      className={classNames(
        "flex items-center border text-text-color font-normal rounded-xl bg-nav-bg shadow-orange-50 border-transparent",
        isFocus ? "!border-primary-color" : "",
        error ? "!border-border-error focus:!border-border-error !text-error" : "",
        disabled ? "cursor-not-allowed" : "cursor-auto",
        className,
      )}
    >
      {prepend}
      <input
        type={type}
        name={name}
        disabled={disabled}
        ref={inputRef}
        {...reset}
        className={classNames(
          `block p-4 ring-0 outline-none w-full border-transparent`,
          unit ? "pr-2" : "",
        )}
        placeholder={placeholder}
        onBlurCapture={handleBlurCapture}
        onFocusCapture={onFocusCapture}
        onChange={handleChange}
      />
      {append}
      {unit && <span className="pr-3 text-xs float-right whitespace-nowrap">{unit}</span>}
    </div>
  );
};

export default Input;
