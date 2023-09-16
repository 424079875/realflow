import {useEffect, useRef, useState} from "react";
import MdEditor, {Plugins} from "react-markdown-editor-lite";
import "react-markdown-editor-lite/lib/index.css";
import "./style.css";
import {uploadIPFS} from "@/utils/upload-ipfs";
import {useDebounce} from "usehooks-ts";
interface IMarkdownEdit {
  defaultValue: string;
  onChangeMarkdown?: (value: string) => void;
}
const MarkdownEdit = (props: IMarkdownEdit) => {
  const {defaultValue, onChangeMarkdown} = props;
  MdEditor.unuse(Plugins.Header);
  MdEditor.unuse(Plugins.Table);
  MdEditor.unuse(Plugins.AutoResize);
  MdEditor.unuse(Plugins.ModeToggle);
  MdEditor.unuse(Plugins.BlockCodeBlock);
  MdEditor.unuse(Plugins.BlockCodeInline);
  MdEditor.unuse(Plugins.FontStrikethrough);
  MdEditor.unuse(Plugins.Clear);
  MdEditor.unuse(Plugins.Logger);
  MdEditor.unuse(Plugins.FullScreen);
  MdEditor.addLocale("en", {
    btnBold: "bold",
    btnItalic: "italic",
    btnUnderline: "underline",
    btnUnordered: "unordered list",
    btnOrdered: "ordered list",
    btnQuote: "quote",
    btnWrap: "warp",
    btnImage: "image",
    btnLink: "link",
  });
  // MdEditor.useLocale("en")
  const mdEditor = useRef(null);
  const [value, setValue] = useState("");
  const debouncedValue = useDebounce<string>(value, 500);

  useEffect(() => {
    if (defaultValue) {
      setValue(defaultValue);
    }
  }, [defaultValue, setValue]);
  useEffect(() => {
    if (debouncedValue) {
      onChangeMarkdown && onChangeMarkdown(value);
    }
  }, [debouncedValue, onChangeMarkdown, value]);
  const handleEditorChange = ({html, text}: {html: string; text: string}) => {
    console.log("html", html);
    setValue(text);
  };
  function onImageUpload(file: File) {
    // eslint-disable-next-line no-async-promise-executor
    return new Promise(async (resolve) => {
      const url = await uploadIPFS(file);
      resolve(url);
    });
  }
  return (
    <MdEditor
      ref={mdEditor}
      value={value}
      defaultValue={defaultValue}
      style={{
        minHeight: "300px",
        height: "100%",
      }}
      markdownClass="markdown_editer !bg-border-color !text-text-color !p-4"
      view={{menu: true, md: true, html: false}}
      onChange={handleEditorChange}
      onImageUpload={onImageUpload}
      renderHTML={() => <></>}
    />
  );
};

export default MarkdownEdit;
