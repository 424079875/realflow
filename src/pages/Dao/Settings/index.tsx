import Tab from "@/components/library/Tab";
import VotingItem from "./VotingItem";
import AddressItem from "./AddressItem";
import AvatarAddress from "@/components/AvatarAddress";
import {getAddressAvatar} from "@/utils/getAvatar";
import useDaoBaseInfo from "../hook/useDaoBaseInfo";
import {formatEther} from "viem";
import useEnvScanBaseUrl from "@/Hook/common/useEnvScanBaseUrl";
const Settings = () => {
  const baseUrl = useEnvScanBaseUrl();
  const {overview} = useDaoBaseInfo();
  return (
    <div>
      <Tab tab="dao.setting.voting" sticky={false}>
        <div className="px-6 py-4">
          <VotingItem
            value={overview?.currentStrategy?.votingDelay || "0"}
            label={"create.voting.delay"}
          />
          {/* <VotingItem
            value={overview?.currentStrategy?.votingPeriod || "0"}
            label={"create.voting.minDuration"}
          /> */}
          <VotingItem
            value={overview?.currentStrategy?.votingPeriod || "0"}
            label={"dao.setting.duration"}
          />
          <VotingItem
            value={
              overview?.currentStrategy?.proposalThreshold
                ? formatEther(overview?.currentStrategy?.proposalThreshold as unknown as bigint)
                : "0"
            }
            label={"create.proposal.threshold"}
          />
        </div>
      </Tab>
      <Tab tab="dao.setting.controller">
        <div className="px-6 py-4">
          <AvatarAddress
            showIcon
            urlType="link"
            openUrl={`${baseUrl}/address/${overview?.id}`}
            avatar={getAddressAvatar(overview?.id)}
            address={overview?.id}
          />
        </div>
      </Tab>
      {/* <Tab tab="dao.setting.auths">
        <div className="px-6 py-4">
          <AddressItem
            label={"dao.transaction"}
            address={"0x9ac2f6c9b0a411b336edb487bb5e8588da36b180"}
          />
        </div>
      </Tab> */}
      <Tab tab="dao.setting.validation">
        <div className="px-6 py-4">
          <AddressItem
            label={"dao.voting"}
            urlType="link"
            openUrl={`${baseUrl}/address/${overview?.currentStrategy?.strategyAddr}`}
            address={overview?.currentStrategy?.strategyAddr}
          />
        </div>
      </Tab>
      <Tab tab="dao.setting.startegie">
        <div className="px-6 py-4">
          <AddressItem
            label="dao.openZeppelin"
            urlType="link"
            openUrl={`${baseUrl}/address/${overview?.currentStrategy?.strategyReference}`}
            address={overview?.currentStrategy?.strategyReference}
          />
        </div>
      </Tab>
      <Tab tab="dao.setting.excution">
        <div className="px-6 py-4">
          <AddressItem
            label={"dao.timelock"}
            urlType="link"
            openUrl={`${baseUrl}/address/${overview?.timelock?.id}`}
            address={overview?.timelock?.id}
          />
        </div>
      </Tab>
    </div>
  );
};

export default Settings;
