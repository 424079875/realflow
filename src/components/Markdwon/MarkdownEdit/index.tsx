import {useEffect, useRef, useState} from "react";
import MdEditor, {Plugins} from "react-markdown-editor-lite";
import "react-markdown-editor-lite/lib/index.css";
import "./style.css";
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
    btnBold: "粗體",
    btnItalic: "斜体11111",
    btnUnderline: "下划线1111",
    btnUnordered: "无序猎豹111",
    btnOrdered: "有序列表111",
    btnQuote: "引用111",
    btnWrap: "换行1111",
    btnImage: "图片上传1111",
    btnLink: "超链接111",
  });
  // MdEditor.useLocale("en")
  const mdEditor = useRef(null);
  const [value, setValue] = useState("");
  useEffect(() => {
    if (defaultValue) {
      setValue(defaultValue);
    }
  }, [defaultValue]);
  const handleEditorChange = ({html, text}: {html: string; text: string}) => {
    console.log("html", html);
    console.log("text", text);
    setValue(text);
    onChangeMarkdown && onChangeMarkdown(text);
  };
  function onImageUpload(file: File) {
    return new Promise((resolve) => {
      console.log(file);
      resolve("http://img.netbian.com/file/2023/0903/165930e9BGL.jpg");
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
