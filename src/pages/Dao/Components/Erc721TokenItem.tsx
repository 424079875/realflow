import Avatar from "@/components/library/Avatar";
import {getAddressAvatar} from "@/utils/getAvatar";
interface IErc721 {
  contractAddress: string;
  name: string;
}
const Erc721TokenItem = (props: IErc721) => {
  const {contractAddress, name} = props;
  return (
    <div className="flex flex-col">
      <Avatar width={120} height={120} image={getAddressAvatar(contractAddress)} />
      <span className="bloc truncate">{name}</span>
    </div>
  );
};

export default Erc721TokenItem;
