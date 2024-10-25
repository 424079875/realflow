import ReactMarkdown from "react-markdown";
import "./style.css";
interface IMarkdownRead {
  markdown: string;
}
const MarkdownRead = (props: IMarkdownRead) => {
  const {markdown} = props;
  return <ReactMarkdown className="markdown_read break-words" children={markdown} />;
};

export default MarkdownRead;
