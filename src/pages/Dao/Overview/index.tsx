import AvatartAndBackground from "@/components/AvatartAndBackground";
import Loading from "@/components/library/Loading";
import {useEffect, useState} from "react";
import ToolButtons from "./ToolButtons";
import DaoInfo from "./DaoInfo";
import useOverview from "../hook/useOverview";
import {IExplore} from "@/type/explore";
import ActiveProposals from "./ActiveProposals";
import CloseProposals from "./CloseProposals";
import usePayTokenAddress2 from "@/Hook/common/usePayTokenAddress2";
const Overview = () => {
  const {overview, loading} = useOverview();
  const {payAddress} = usePayTokenAddress2();
  const [daoInfo, setDaoInfo] = useState<IExplore>({} as IExplore);
  useEffect(() => {
    if (!loading && overview) {
      //console.log("overview", overview);
      setDaoInfo(overview);
    }
  }, [loading, overview]);
  useEffect(() => {
    console.log("payAddress", payAddress);
  }, [payAddress]);
  if (loading) {
    return (
      <div className="w-full p-6">
        <Loading />
      </div>
    );
  }
  return (
    <div className="flex-1">
      <div className="relative">
        <AvatartAndBackground
          className="!mb-8"
          bannerHeight="h-[140px]"
          avatarBotton="-bottom-[24px]"
          preventAvatar
          preventBg
          background={daoInfo?.metadata?.background}
          avatar={daoInfo?.metadata?.avatar}
        />
        <ToolButtons daoId={daoInfo?.id} avatar={daoInfo?.metadata?.avatar} />
      </div>
      <DaoInfo
        name={daoInfo?.metadata?.name}
        proposals={daoInfo?.proposals?.length}
        votes={daoInfo?.votes}
        website={daoInfo?.metadata?.website}
        twitter={daoInfo?.metadata?.telegram}
        discord={daoInfo?.metadata?.discord}
        telegram={daoInfo?.metadata?.telegram}
      />
      <ActiveProposals />
      <CloseProposals />
    </div>
  );
};

export default Overview;
