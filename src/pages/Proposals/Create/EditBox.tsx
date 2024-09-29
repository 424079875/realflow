import MarkdownEdit from "@/components/Markdwon/MarkdownEdit";
import MarkdownRead from "@/components/Markdwon/MarkdownRead";
import Tab from "@/components/library/Tab";
import {useEffect, useMemo, useState} from "react";
const editTab = [
  {
    name: "proposals.create.write",
    value: "write",
  },
  {
    name: "proposals.create.prrview",
    value: "prrview",
  },
];
interface IEditBox {
  defaultValue?: string;
  onChangeMarkdwon?: (value: string) => void;
}
const EditBox = (props: IEditBox) => {
  const {defaultValue, onChangeMarkdwon} = props;
  const [markdown, setMarkdown] = useState<string>("");
  const [currentTab, setCurrentTab] = useState<string>("write");
  useEffect(() => {
    if (defaultValue) {
      setMarkdown(defaultValue);
    }
  }, [defaultValue]);
  const changeTab = (tab: string) => {
    setCurrentTab(tab);
  };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const onChangeMarkdown = (value: string) => {
    setMarkdown(value);
    onChangeMarkdwon && onChangeMarkdwon(value);
  };
  const currentPage = useMemo(() => {
    return currentTab === "write" ? (
      <MarkdownEdit defaultValue={markdown} onChangeMarkdown={onChangeMarkdown} />
    ) : (
      <div className="border rounded-lg  bg-nav-bg h-full min-h-[300px] py-2 px-4">
        <MarkdownRead markdown={markdown} />
      </div>
    );
  }, [currentTab, markdown, onChangeMarkdown]);
  return (
    <>
      <Tab
        className="!px-0 !text-[12px] !font-normal"
        showBottomBorder={false}
        tabsList={editTab}
        defaultTab={currentTab}
        onTabChange={changeTab}
      />
      {/* <MarkdownEdit defaultValue={""} /> */}
      {currentPage}
    </>
  );
};

export default EditBox;
