import CopyButton from "@/components/Button/CopyButton";
import SendButton from "@/components/Button/SendButton";
import Tab from "@/components/library/Tab";
import ListItem from "@/feature/Modal/ListItem";
import formateAddress from "@/utils/formate/formateAddress";
import TokenTab from "./TokenTab";

const Treasury = () => {
  return (
    <div>
      <div className="flex items-center justify-end p-6 gap-2">
        <CopyButton text={"1231231231"} />
        <SendButton />
      </div>
      <Tab tab="dao.treasury">
        <div className="py-4 px-6">
          <ListItem
            className="border-b pb-4"
            avatar={"https://cdn.stamp.fyi/avatar/0x67054bdc2b39aec393fc6b20c2eee0170f6671c0?s=64"}
            label={formateAddress("0x4d95a8be4f1d24d50cc0d7b12f5576fa4bbd892b")}
            desc={formateAddress("0x4d95a8be4f1d24d50cc0d7b12f5576fa4bbd892b")}
            value={"0x4d95a8be4f1d24d50cc0d7b12f5576fa4bbd892b"}
          >
            <span className=" text-xl text-text-color">$0</span>
          </ListItem>
        </div>
      </Tab>
      <TokenTab />
    </div>
  );
};

export default Treasury;
