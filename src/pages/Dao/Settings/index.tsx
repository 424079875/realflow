import Tab from "@/components/library/Tab";
import VotingItem from "./VotingItem";
import AddressItem from "./AddressItem";
import AvatarAddress from "@/components/AvatarAddress";
import {getAddressAvatar} from "@/utils/getAvatar";
// interface ISettings {
//   votingDelay: string;
//   votingPeriod: string;
//   proposalThreshold: string;
//   controller: string;
//   auth: string;
//   power: string;
//   openzeppelin: string;
//   timeLock: string;
// }
const Settings = () => {
  // const {
  //   votingDelay,
  //   votingPeriod,
  //   proposalThreshold,
  //   controller,
  //   auth,
  //   power,
  //   openzeppelin,
  //   timeLock,
  // } = props;
  return (
    <div>
      <Tab tab="dao.setting.voting" sticky={false}>
        <div className="px-6 py-4">
          <VotingItem value={"10000"} label={"create.voting.delay"} />
          <VotingItem value={"2"} label={"create.voting.minDuration"} />
          <VotingItem value={"3"} label={"create.voting.maxDuration"} />
          <VotingItem value={"4"} label={"create.proposal.threshold"} />
        </div>
      </Tab>
      <Tab tab="dao.setting.controller">
        <div className="px-6 py-4">
          <AvatarAddress
            showIcon
            avatar={getAddressAvatar("0x9ac2f6c9b0a411b336edb487bb5e8588da36b180")}
            address={"0x9ac2f6c9b0a411b336edb487bb5e8588da36b180"}
          />
        </div>
      </Tab>
      <Tab tab="dao.setting.auths">
        <div className="px-6 py-4">
          <AddressItem
            label={"dao.transaction"}
            address={"0x9ac2f6c9b0a411b336edb487bb5e8588da36b180"}
          />
        </div>
      </Tab>
      <Tab tab="dao.setting.validation">
        <div className="px-6 py-4">
          <AddressItem
            label={"dao.voting"}
            address={"0x9ac2f6c9b0a411b336edb487bb5e8588da36b180"}
          />
        </div>
      </Tab>
      <Tab tab="dao.setting.startegie">
        <div className="px-6 py-4">
          <AddressItem
            label={"dao.openZeppelin"}
            address={"0x9ac2f6c9b0a411b336edb487bb5e8588da36b180"}
          />
        </div>
      </Tab>
      <Tab tab="dao.setting.excution">
        <div className="px-6 py-4">
          <AddressItem
            label={"dao.timelock"}
            address={"0x9ac2f6c9b0a411b336edb487bb5e8588da36b180"}
          />
        </div>
      </Tab>
    </div>
  );
};

export default Settings;
