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
      className={`p-4 block w-full text-text-color ring-0 border outline-none border-transparent focus:border-primary-color rounded-xl !bg-nav-bg shadow-orange-50 ${className}`}
      defaultValue={defaultValue}
      {...rest}
    />
  );
};

export default TextArea;
