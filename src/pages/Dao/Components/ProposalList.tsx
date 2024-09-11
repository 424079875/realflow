import Empty from "@/components/Empty";
import ProposalsItem from "@/components/ProposalsItem";
import Loading from "@/components/library/Loading";
import {IProposalsItem} from "@/type/proposals";
import {timeStampToDate} from "@/utils/formate/formateTime";
import {getAddressAvatar} from "@/utils/getAvatar";

interface IProposalaList {
  voteCount?: string;
  voteLoading?: boolean;
  loading: boolean;
  list: IProposalsItem[];
  isEmpty?: boolean;
}
const ProposalList = (props: IProposalaList) => {
  const {loading, list, voteCount, voteLoading} = props;
  if (loading || voteLoading) {
    return (
      <div className="mx-6 py-3">
        <Loading className=" text-text-color" />
      </div>
    );
  }
  if (list.length === 0) {
    return (
      <div className="px-6 py-3">
        <Empty tips="dao.empty" />
      </div>
    );
  }
  return (
    <>
      {list.map((item) => {
        return (
          <ProposalsItem
            id={item.id}
            key={item.id}
            title={item.metadataInfo.title}
            content={item.metadataInfo.content}
            avatar={getAddressAvatar(item.proposer.id)}
            address={item.proposer.id}
            status={item.status}
            time={timeStampToDate(item.createTimestamp)}
            isShowButton={
              item.isShowButton && item.status === "1" && parseFloat(voteCount || "0") > 0
            }
            // isShowButton={true}
          />
        );
      })}
    </>
  );
};

export default ProposalList;
