import FormItem from "@/components/Form/FormItem";
import {useMemo, useRef} from "react";
import {IListItem} from "../Modal/ListItem";
import ListModal, {IListModalRef} from "../Modal/ListModal";
import {useTranslation} from "react-i18next";
interface ITokenSelect {
  label: string;
  listLabel: string;
  defaultSelectAddress?: string;
  list: IListItem[];
  onSelect?: (value: IListItem) => void;
}
const TokenSelect = (props: ITokenSelect) => {
  const {t} = useTranslation();
  const {label, listLabel, defaultSelectAddress, list, onSelect} = props;
  const listModalRef = useRef<IListModalRef>(null);

  const selectToken = useMemo(() => {
    return list.find((item) => item.value === defaultSelectAddress);
  }, [defaultSelectAddress, list]);
  const openListModal = () => {
    listModalRef.current?.open();
  };
  const handleSelect = (value: IListItem) => {
    onSelect && onSelect(value);
    listModalRef.current?.close();
  };
  return (
    <FormItem label={label}>
      <div className="flex items-center gap-1" onClick={openListModal}>
        <img className="w-[20px] h-[20px]" src={selectToken?.avatar} alt="icon" />
        <span className=" text-text-color">{selectToken?.label}</span>
      </div>
      <ListModal
        ref={listModalRef}
        title={t(listLabel)}
        list={list}
        showBalance
        onSelect={handleSelect}
      />
    </FormItem>
  );
};

export default TokenSelect;
