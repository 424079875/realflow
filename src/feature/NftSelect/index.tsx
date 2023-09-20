import FormItem from "@/components/Form/FormItem";
import ListNftModal, {IListNftModalRef} from "../Modal/ListNftModal";
import {useRef} from "react";
import {IListItem} from "../Modal/ListItem";
import {useMemo} from "react";
import {useTranslation} from "react-i18next";
interface INftSelect {
  list: IListItem[];
  defaultSelectAddress?: string;
  onSelect?: (value: IListItem) => void;
}
const NftSelect = (props: INftSelect) => {
  const {t} = useTranslation();
  const {list, defaultSelectAddress, onSelect} = props;
  const listModalRef = useRef<IListNftModalRef>(null);
  const selectToken = useMemo(() => {
    return list.find((item) => item.value === defaultSelectAddress);
  }, [defaultSelectAddress, list]);
  const openSelectModal = () => {
    listModalRef.current?.open();
  };
  const handleSelect = (value: IListItem) => {
    onSelect && onSelect(value);
    listModalRef.current?.close();
  };
  return (
    <FormItem label={"proposals.create.selectNFT"} className=" cursor-pointer">
      <div className=" text-text-color" onClick={openSelectModal}>
        {selectToken?.label || t("proposals.create.selectNFT")}
      </div>
      <ListNftModal ref={listModalRef} list={list} onSelect={handleSelect} />
    </FormItem>
  );
};

export default NftSelect;
