import Avatar from "@/components/library/Avatar";
import IToken from "@/type/dao/token";
import {getAddressAvatar} from "@/utils/getAvatar";

const Erc721TokenItem = (props: IToken) => {
  const {contractAddress, name} = props;
  return (
    <div className="flex flex-col">
      <Avatar width={120} height={120} image={getAddressAvatar(contractAddress)} />
      <span className="bloc truncate">{name}</span>
    </div>
  );
};

export default Erc721TokenItem;
