import AvatarAddress from "@/components/AvatarAddress";
import {getAddressAvatar} from "@/utils/getAvatar";
import {useTranslation} from "react-i18next";
interface IAddressItem {
  label: string;
  address: string;
  openUrl?: string;
  urlType?: "local" | "link";
}
const AddressItem = ({label, address, openUrl, urlType}: IAddressItem) => {
  const {t} = useTranslation();
  return (
    <div className="flex justify-between items-center pb-6 border-b text-heading">
      <span className=" font-semibold">{t(label)}</span>
      <AvatarAddress
        showIcon
        urlType={urlType}
        openUrl={openUrl}
        avatar={getAddressAvatar(address)}
        address={address}
      />
    </div>
  );
};

export default AddressItem;
