import Empty from "../../../components/Empty";
import IToken from "@/type/dao/token";
import Erc721TokenItem from "../Components/Erc721TokenItem";
interface IERC721List {
  list: IToken[];
}
const Erc721List = (props: IERC721List) => {
  const {list} = props;
  if (list.length === 0) {
    return <Empty tips="common.noToken" />;
  }
  return (
    <div>
      {list.map((item) => (
        <Erc721TokenItem {...item} />
      ))}
    </div>
  );
};

export default Erc721List;
