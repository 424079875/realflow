import Button from "@/components/library/Button";
import Filter from "./Filter";
import {HiOutlineLightningBolt} from "react-icons/hi";
import CreateButton from "../../../components/Button/CreateButton";
import ToolTip from "@/components/library/ToolTip";
import Empty from "../Components/Empty";
import ProposalsItem from "@/components/ProposalsItem";
import Tab from "@/components/library/Tab";

const Proposals = () => {
  return (
    <div>
      <div className="flex justify-between items-center p-6">
        <Filter />
        <div className=" flex items-center gap-2">
          <ToolTip position={"top"} content={"dao.power"} anchor={".vote"}>
            <Button className="vote">
              <div className="flex items-center justify-center gap-1">
                <HiOutlineLightningBolt />
                <span>1 LS</span>
              </div>
            </Button>
          </ToolTip>
          <CreateButton />
        </div>
      </div>
      <Tab tab="dao.proposalsTitle">
        <Empty />
        <ProposalsItem
          id={"3"}
          title={"Lorem ipsum dolor sit amet, consectetur adipiscing elit"}
          avatar={"	https://cdn.stamp.fyi/avatar/0xef8305e140ac520225daf050e2f71d5fbcc543e7?s=48"}
          address={"0xef8305e140ac520225daf050e2f71d5fbcc543e7"}
          time={"2023-9-2 10:58:00"}
        />
      </Tab>
    </div>
  );
};

export default Proposals;
