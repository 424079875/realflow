import classNames from "classnames";
import {AiOutlineLoading3Quarters} from "react-icons/ai";
interface ILoading {
  size?: number;
  className?: string;
}
const Loading = (props: ILoading) => {
  const {size = 20, className = ""} = props;
  return (
    <AiOutlineLoading3Quarters size={size} className={classNames("animate-loading", className)} />
  );
};

export default Loading;
