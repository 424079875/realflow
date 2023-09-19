import Button from "@/components/library/Button";
import Loading from "@/components/library/Loading";
import ToolTip from "@/components/library/ToolTip";
import {HiOutlineLightningBolt} from "react-icons/hi";

interface IVoteButton {
  loading: boolean;
  voteCount: string;
  symbol: string;
}
const VoteButton = (props: IVoteButton) => {
  const {loading, voteCount, symbol} = props;
  if (loading) {
    return (
      <ToolTip position={"top"} content={"dao.power"} anchor={".vote"}>
        <Button buttonType="circle" className="vote">
          <span className="flex items-center justify-center">
            <Loading />
          </span>
        </Button>
      </ToolTip>
    );
  }
  return (
    <ToolTip position={"top"} content={"dao.power"} anchor={".vote"}>
      <Button className="vote">
        <div className="flex items-center justify-center gap-1">
          <HiOutlineLightningBolt />
          <span>
            {voteCount} {symbol}
          </span>
        </div>
      </Button>
    </ToolTip>
  );
};

export default VoteButton;
