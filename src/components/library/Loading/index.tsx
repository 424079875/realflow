import classNames from "classnames";
import {AiOutlineLoading3Quarters} from "react-icons/ai";
interface ILoading {
  size?: number;
  className?: string;
  min?: boolean;
}
const Loading = (props: ILoading) => {
  const {size = 20, className = "", min = false} = props;
  return (
    <div className={`flex justify-center items-center ${!min && "w-full h-full min-h-[200px]"}`}>
      <AiOutlineLoading3Quarters size={size} className={classNames("animate-loading", className)} />
    </div>
  );
};

export default Loading;
