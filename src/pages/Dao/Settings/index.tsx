import Tab from "@/components/library/Tab";
import VotingItem from "./VotingItem";
import AddressItem from "./AddressItem";
import AvatarAddress from "@/components/AvatarAddress";
import {getAddressAvatar} from "@/utils/getAvatar";
import useDaoBaseInfo from "../hook/useDaoBaseInfo";
import {formatEther} from "viem";
import useEnvScanBaseUrl from "@/Hook/common/useEnvScanBaseUrl";
import {formatSeconds} from "@/utils/formate/formateDate";
import {useMemo} from "react";
import {useTranslation} from "react-i18next";
import {convertSeconds} from "@/utils/formate/formateTime";
import {addThousandSeparator} from "@/utils/formate/formateNumber";
const Settings = () => {
  const {t} = useTranslation();
  const baseUrl = useEnvScanBaseUrl();
  const {overview} = useDaoBaseInfo();
  const formatI18n = (second: string) => {
    const {days, minutes, hours} = formatSeconds(second || "0");
    return `${days} ${t("create.execution.days")} ${hours} ${t(
      "create.execution.hours",
    )} ${minutes} ${t("create.execution.min")}`;
  };
  const formatBlock = (block: string) => {
    const aboutText = t("create.voting.time", {
      time: (() => {
        const r = convertSeconds(parseInt(block || "0") * 5);
        return `${r.value} ${t("common." + r.unit)}`;
      })(),
    });
    return (
      <>
        {addThousandSeparator(block || "0") || "0"}
        <span className=" text-sm font-normal text-secourd-text-color"> ({aboutText})</span>
      </>
    );
  };
  const timeLockDelay = useMemo(() => {
    return formatI18n(overview?.timelock?.delay);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t, overview?.timelock?.delay]);

  const delay = useMemo(() => {
    return formatBlock(overview?.currentStrategy?.votingDelay);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [overview?.currentStrategy?.votingDelay]);

  const votingPeriod = useMemo(() => {
    return formatBlock(overview?.currentStrategy?.votingPeriod);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [overview?.currentStrategy?.votingDelay]);

  const gracrPeriod = useMemo(() => {
    return `${import.meta.env.VITE_GRACE_DAY} ${t("create.execution.days")} ${
      import.meta.env.VITE_GRACE_HOUR
    } ${t("create.execution.hours")} ${import.meta.env.VITE_GRACE_MINUTE} ${t(
      "create.execution.min",
    )}`;
  }, [t]);
  return (
    <div>
      <Tab tab="dao.setting.voting" sticky={false}>
        <div className="px-6 py-4">
          <VotingItem isReactNote value={delay} label={"dao.setting.delay"} />
          {/* <VotingItem
            value={overview?.currentStrategy?.votingPeriod || "0"}
            label={"create.voting.minDuration"}
          /> */}
          <VotingItem isReactNote value={votingPeriod} label={"dao.setting.duration"} />
          <VotingItem isReactNote value={timeLockDelay} label={"dao.setting.timeLockDelay"} />
          <VotingItem value={gracrPeriod} label={"dao.setting.gracrPeriod"} />
          <VotingItem
            value={
              overview?.currentStrategy?.proposalThreshold
                ? formatEther(overview?.currentStrategy?.proposalThreshold as unknown as bigint)
                : "0"
            }
            label={"dao.setting.proposalThreshold"}
          />
          <VotingItem
            value={
              overview?.currentStrategy?.quorumVotes
                ? formatEther(overview?.currentStrategy?.quorumVotes as unknown as bigint)
                : "0"
            }
            label={"dao.setting.quorum"}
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
