import CopyButton from "@/components/Button/CopyButton";
import SendButton from "@/components/Button/SendButton";
import Tab from "@/components/library/Tab";
import ListItem from "@/feature/Modal/ListItem";
import formateAddress from "@/utils/formate/formateAddress";
import TokenTab from "./TokenTab";
import useDaoBaseInfo from "../hook/useDaoBaseInfo";
import Loading from "@/components/library/Loading";
import {getAddressAvatar} from "@/utils/getAvatar";

const Treasury = () => {
  const {loading, overview} = useDaoBaseInfo();
  if (loading) {
    return (
      <div className="w-full p-6">
        <Loading />
      </div>
    );
  }
  return (
    <div>
      <div className="flex items-center justify-end p-6 gap-2">
        <CopyButton text={overview?.timelock?.id} />
        <SendButton />
      </div>
      <Tab tab="dao.treasury">
        <div className="py-4 px-6">
          <ListItem
            className="border-b pb-4"
            avatar={getAddressAvatar(overview?.timelock?.id)}
            label={formateAddress(overview?.timelock?.id)}
            desc={formateAddress(overview?.timelock?.id)}
            value={overview?.timelock?.id}
          >
            {/* <span className=" text-xl text-text-color">$0</span> */}
          </ListItem>
        </div>
      </Tab>
      <TokenTab timelockAddress={overview?.timelock?.id} />
    </div>
  );
};

export default Treasury;
