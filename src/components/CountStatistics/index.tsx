import {AnchorHTMLAttributes} from "react";
interface ICountStatistics extends AnchorHTMLAttributes<HTMLDivElement> {
  proposals: number;
  votes: number;
}
const CountStatistics = (props: ICountStatistics) => {
  const {proposals, votes, className = ""} = props;
  return (
    <div className={className}>
      <b className="text-text-color">{proposals}</b>
      <span> proposals · </span>
      <b className="text-text-color">{votes}</b>
      <span> votes</span>
    </div>
  );
};

export default CountStatistics;
