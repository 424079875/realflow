import Empty from "../../../components/Empty";
import IToken from "@/type/dao/token";
import Erc20TokenItem from "../Components/Erc20TokenItem";
interface IERC20List {
  list: IToken[];
}
const Erc20List = (props: IERC20List) => {
  const {list} = props;
  if (list.length === 0) {
    return <Empty tips="common.noToken" />;
  }
  return (
    <div>
      {list.map((item) => (
        <Erc20TokenItem key={item.contractAddress} {...item} />
      ))}
    </div>
  );
};

export default Erc20List;
