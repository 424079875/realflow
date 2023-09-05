import AvatartAndBackground from "@/components/AvatartAndBackground";
import Loading from "@/components/library/Loading";
import {IDaoInfo, IGovernorProject} from "@/type/dao/dao";
import {useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import ToolButtons from "./ToolButtons";
import DaoInfo from "./DaoInfo";
import ProposalsItem from "@/components/ProposalsItem";
import Tab from "@/components/library/Tab";
const Overview = () => {
  const params = useParams();
  const [daoInfo, setDaoInfo] = useState<IDaoInfo>({} as IDaoInfo);
  const [loading, setLoading] = useState<boolean>(true);
  useEffect(() => {
    if (params.id) {
      getDaoInfo();
    }
  }, [params]);
  const getDaoInfo = () => {
    setLoading(true);
    const daoInfo: IDaoInfo = {
      id: "1",
      currentStrategy: {
        id: "1.1",
        votingDelay: 100, //投票开始延迟
        votingPeriod: 129, //投票周期
        proposalThreshold: 10, //发起提案阈值
        quorumVotes: 100, //法定人数
        strategyName: "计票策略名称", //计票策略名称
        strategyAddr: "计票策略地址", //计票策略地址
        strategyReference: "计票策略引用地址", //计票策略引用地址
      },
      metadata: {
        avatar:
          "https://cdn.stamp.fyi/space-sx/0x9ac2f6c9b0a411b336edb487bb5e8588da36b180?s=180&cb=ab1028f27a698bfc",
        banner:
          "https://cdn.stamp.fyi/space-cover-sx/0x9ac2f6c9b0a…bb5e8588da36b180?w=1500&h=156&cb=2a4293c11d20ecf7",
        about:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        website: "https://snapshotx.xyz/#/matic:0xa98d476118af1a2c9eab803db9688e33cf68435f",
        twitter: "https://twitter.com/X",
        discord: "https://discord.gg/9HRDbwFv",
        telegram: "https://t.me/blocktempo",
      },
      timelock: {
        id: "1.2", //对应project中的timelock地址
        gov: {} as IGovernorProject, // timelock对应的项目
        delay: 100,
        transactions: [],
      },
      proposals: [],
      users: [],
    };
    setTimeout(() => {
      setDaoInfo(daoInfo);
      setLoading(false);
    }, 1500);
  };
  if (loading) {
    return <Loading />;
  }
  return (
    <div>
      <div className="relative">
        <AvatartAndBackground
          className="!mb-8"
          bannerHeight="h-[140px]"
          avatarBotton="-bottom-[24px]"
          preventAvatar
          preventBg
          background={daoInfo.metadata.banner}
          avatar={daoInfo.metadata.avatar}
        />
        <ToolButtons />
      </div>
      <DaoInfo
        name={"LADS Dao"}
        proposals={12}
        votes={2}
        website={daoInfo.metadata.website}
        twitter={daoInfo.metadata.telegram}
        discord={daoInfo.metadata.discord}
        telegram={daoInfo.metadata.telegram}
      />
      <Tab tab="dao.active">
        <ProposalsItem
          id={"1"}
          title={"Lorem ipsum dolor sit amet, consectetur adipiscing elit"}
          avatar={"	https://cdn.stamp.fyi/avatar/0xef8305e140ac520225daf050e2f71d5fbcc543e7?s=48"}
          address={"0xef8305e140ac520225daf050e2f71d5fbcc543e7"}
          time={"2023-9-2 10:58:00"}
          isShowButton
        />
        <ProposalsItem
          id={"2"}
          title={"Lorem ipsum dolor sit amet, consectetur adipiscing elit"}
          avatar={"	https://cdn.stamp.fyi/avatar/0xef8305e140ac520225daf050e2f71d5fbcc543e7?s=48"}
          address={"0xef8305e140ac520225daf050e2f71d5fbcc543e7"}
          time={"2023-9-2 10:58:00"}
          isShowButton
        />
        <ProposalsItem
          id={"3"}
          title={"Lorem ipsum dolor sit amet, consectetur adipiscing elit"}
          avatar={"	https://cdn.stamp.fyi/avatar/0xef8305e140ac520225daf050e2f71d5fbcc543e7?s=48"}
          address={"0xef8305e140ac520225daf050e2f71d5fbcc543e7"}
          time={"2023-9-2 10:58:00"}
          isShowButton
        />
      </Tab>
      <Tab tab="dao.close">
        <ProposalsItem
          id={"3"}
          title={"Lorem ipsum dolor sit amet, consectetur adipiscing elit"}
          avatar={"	https://cdn.stamp.fyi/avatar/0xef8305e140ac520225daf050e2f71d5fbcc543e7?s=48"}
          address={"0xef8305e140ac520225daf050e2f71d5fbcc543e7"}
          time={"2023-9-2 10:58:00"}
        />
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

export default Overview;
