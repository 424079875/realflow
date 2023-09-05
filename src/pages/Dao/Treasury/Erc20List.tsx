import Empty from "../Components/Empty";
import IToken from "@/type/dao/token";
import Erc20TokenItem from "../Components/Erc20TokenItem";
interface IERC20List {
  list: IToken[];
}
const Erc20List = (props: IERC20List) => {
  const {list} = props;
  if (list.length === 0) {
    return <Empty />;
  }
  return (
    <div>
      {list.map((item) => (
        <Erc20TokenItem {...item} />
      ))}
    </div>
  );
};

export default Erc20List;
