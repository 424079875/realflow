import formateAddress from "@/utils/formate/formateAddress";
import {getAddressAvatar} from "@/utils/getAvatar";
import {useMemo} from "react";
import {useAccount} from "wagmi";

const useAddressList = () => {
  const {address} = useAccount();
  const avatar = useMemo(() => {
    return getAddressAvatar(address as string);
  }, [address]);
  return useMemo(
    () => [
      {
        avatar: avatar,
        label: "You",
        value: address as string,
        desc: formateAddress(address as string),
      },
    ],
    [address, avatar],
  );
};

export default useAddressList;
