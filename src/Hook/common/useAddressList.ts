import {IAddress} from "@/type/common";
import formateAddress from "@/utils/formate/formateAddress";
import {getAddressAvatar} from "@/utils/getAvatar";
import {useMemo} from "react";
import {useAccount} from "wagmi";

const useAddressList = () => {
  const {address} = useAccount();
  const localAddressList = JSON.parse(localStorage.getItem("addressList") || "[]") as IAddress[];
  const avatar = useMemo(() => {
    return getAddressAvatar(address as string);
  }, [address]);
  return useMemo(() => {
    const addressList = localAddressList.map((item) => {
      return {
        avatar: getAddressAvatar(item.address),
        label: item.label,
        value: item.address as string,
        desc: formateAddress(item.address as string),
      };
    });
    if (address) {
      addressList.unshift({
        avatar: avatar,
        label: "You",
        value: address as string,
        desc: formateAddress(address as string),
      });
    }
    return addressList;
  }, [address, avatar, localAddressList]);
};

export default useAddressList;
