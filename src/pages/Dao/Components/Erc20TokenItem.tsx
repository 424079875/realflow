import Loading from "@/components/library/Loading";
import ListItem from "@/feature/Modal/ListItem";
import IToken from "@/type/dao/token";
import {formatePrice} from "@/utils/formate/formateNumber";
import {getAddressAvatar} from "@/utils/getAvatar";
interface IErc20TokenItem extends IToken {
  hasSign?: boolean;
}

const Erc20TokenItem = (props: IErc20TokenItem) => {
  const {contractAddress, symbol, name, balance, hasSign = false} = props;
  return (
    <ListItem
      className="pb-4"
      avatar={getAddressAvatar(contractAddress)}
      label={symbol}
      desc={name}
      value={contractAddress}
    >
      <span className=" text-xl text-text-color">
        {!balance && <Loading min></Loading>}
        {balance && formatePrice(balance, hasSign)}
      </span>
    </ListItem>
  );
};

export default Erc20TokenItem;
