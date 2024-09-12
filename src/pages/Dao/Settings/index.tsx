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
import StepBox from "@/pages/Create/components/body/StepBox";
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
    <div className="flex-1">
      <StepBox title="dao.aside.treasury"></StepBox>
      <div className="bg-nav-bg rounded-xl my-5 p-5">
        <h3 className="pb-8">{t("dao.setting.voting")}</h3>
        <div className="grid gap-4 grid-cols-2">
          <VotingItem isReactNote value={delay} label={"dao.setting.delay"} />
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
      </div>
      <div className="bg-nav-bg rounded-xl my-5 p-5">
        <h3 className="pb-4">{t("dao.setting.controller")}</h3>
        <AvatarAddress
          showIcon
          urlType="link"
          openUrl={`${baseUrl}/address/${overview?.id}`}
          avatar={getAddressAvatar(overview?.id)}
          address={overview?.id}
        />
      </div>

      <div className="bg-nav-bg rounded-xl my-5 p-5">
        <h3 className="pb-4">{t("dao.setting.validation")}</h3>
        <AddressItem
          label={"dao.voting"}
          urlType="link"
          openUrl={`${baseUrl}/address/${overview?.currentStrategy?.strategyAddr}`}
          address={overview?.currentStrategy?.strategyAddr}
        />
      </div>
      {/* <Tab tab="dao.setting.auths">
        <div className="px-6 py-4">
          <AddressItem
            label={"dao.transaction"}
            address={"0x9ac2f6c9b0a411b336edb487bb5e8588da36b180"}
          />
        </div>
      </Tab> */}

      <div className="bg-nav-bg rounded-xl my-5 p-5">
        <h3 className="pb-4">{t("dao.setting.startegie")}</h3>
        <AddressItem
          label="dao.openZeppelin"
          urlType="link"
          openUrl={`${baseUrl}/address/${overview?.currentStrategy?.strategyReference}`}
          address={overview?.currentStrategy?.strategyReference}
        />
      </div>

      <div className="bg-nav-bg rounded-xl my-5 p-5">
        <h3 className="pb-4">{t("dao.setting.excution")}</h3>
        <AddressItem
          label={"dao.timelock"}
          urlType="link"
          openUrl={`${baseUrl}/address/${overview?.timelock?.id}`}
          address={overview?.timelock?.id}
        />
      </div>
    </div>
  );
};

export default Settings;
