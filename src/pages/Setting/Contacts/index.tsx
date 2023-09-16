import AddButton from "@/components/Button/AddButton";
import Tab from "@/components/library/Tab";
import AddAddressModa, {IAddressModalRef} from "@/feature/Modal/AddAddressModa";
import ListItem from "@/feature/Modal/ListItem";
import {IAddress} from "@/type/common";
import formateAddress from "@/utils/formate/formateAddress";
import {getAddressAvatar} from "@/utils/getAvatar";
import {useRef, useState} from "react";
import {HiOutlinePencil, HiOutlineTrash} from "react-icons/hi";

const Contacts = () => {
  const [defaultName, setDefaultName] = useState<string>("");
  const [defaultAddress, setDefaultAddress] = useState<string>("");
  const addAddressModalRef = useRef<IAddressModalRef>(null);
  const [addressList, setAddressList] = useState<IAddress[]>(
    JSON.parse(localStorage.getItem("addressList") || "[]") as IAddress[],
  );
  const openModal = () => {
    setDefaultName("");
    setDefaultAddress("");
    addAddressModalRef.current?.open();
  };
  const confirmAdd = (address: string, label: string) => {
    const addressListLocal = JSON.parse(localStorage.getItem("addressList") || "[]") as IAddress[];
    const findAddress = defaultAddress ? defaultAddress : address;
    const item = addressListLocal.find((item) => item.address === findAddress);
    if (item) {
      item.address = address;
      item.label = label;
    } else {
      addressListLocal.push({address, label});
    }
    localStorage.setItem("addressList", JSON.stringify(addressListLocal));
    setAddressList(addressListLocal);
    addAddressModalRef.current?.close();
  };
  const onEdit = (item: IAddress) => {
    setDefaultName(item.label);
    setDefaultAddress(item.address);
    addAddressModalRef.current?.open();
  };
  const onDelete = (item: IAddress) => {
    const addressListLocal = addressList;
    addressListLocal.splice(addressListLocal.indexOf(item), 1);
    localStorage.setItem("addressList", JSON.stringify(addressListLocal));
    setAddressList(addressListLocal);
  };
  return (
    <div className="h-full felx-1 w-full overflow-hidden mr-0 ml xl:ml-[240px] xl:mr-[240px] border-r">
      <div className="flex justify-end p-6 pb-1">
        <AddButton onClick={openModal} />
      </div>
      <Tab tab="setting.contracts">
        <div className="w-full px-6">
          {addressList.map((item) => (
            <ListItem
              className="py-4 border-b group"
              avatar={getAddressAvatar(item.address)}
              label={item.label}
              desc={formateAddress(item.address)}
              value={item.address}
            >
              <div className="flex items-center gap-2 text-text-color invisible group-hover:visible">
                <HiOutlinePencil size={20} onClick={() => onEdit(item)} />
                <HiOutlineTrash size={20} onClick={() => onDelete(item)} />
              </div>
            </ListItem>
          ))}
        </div>
      </Tab>
      <AddAddressModa
        ref={addAddressModalRef}
        defaultAddress={defaultAddress}
        defaultLabel={defaultName}
        onConfirm={confirmAdd}
      />
    </div>
  );
};

export default Contacts;
