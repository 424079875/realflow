import Discussion from "./Discussion";
import {getAddressAvatar} from "@/utils/getAvatar";
import ListItem from "@/feature/Modal/ListItem";
import formateDate from "@/utils/formate/formateDate";
import formateAddress from "@/utils/formate/formateAddress";
import ProposalsContext from "./Context";
import Aside from "./Aside";

const ProposalsDetail = () => {
  return (
    <div className="w-full px-6 py-4">
      <div className="flex-1 md:mr-[340px]">
        <ListItem
          className="border-b pb-4"
          avatar={getAddressAvatar("0x2fb231a3ac7c40888d2e6773f5600851b0c20ce4")}
          label={formateAddress("0x2fb231a3ac7c40888d2e6773f5600851b0c20ce4")}
          desc={formateDate("2023.9.3 10:10:00")}
          value="0x2fb231a3ac7c40888d2e6773f5600851b0c20ce4"
        />
        <ProposalsContext />
        <Discussion url="https://forum.balancer.fi/c/governance/proposals/11" />
      </div>
      <Aside />
    </div>
  );
};

export default ProposalsDetail;
