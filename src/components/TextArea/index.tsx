import {AnchorHTMLAttributes} from "react";
type TTextArea = Omit<AnchorHTMLAttributes<HTMLTextAreaElement>, "name">;
interface ITextArea extends TTextArea {
  defaultValue?: string;
  rows?: number;
  placeholder?: string;
}

const TextArea = (props: ITextArea) => {
  const {defaultValue, rows = 3, className, placeholder = "", ...rest} = props;
  return (
    <textarea
      rows={rows}
      placeholder={placeholder}
      className={`block w-full rounded-md bg-border-color text-text-color ring-0 outline-none ${className}`}
      defaultValue={defaultValue}
      {...rest}
    />
  );
};

export default TextArea;
