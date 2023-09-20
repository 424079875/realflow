import Modal, {IModalRef} from "@/components/library/Modal";
import {forwardRef, useImperativeHandle, useMemo, useRef, useState} from "react";
import {IListItem} from "./ListItem";
import SearchInput from "@/components/library/SearchInput";
import {useTranslation} from "react-i18next";
import {useDebounce} from "usehooks-ts";
import Erc721TokenItem from "@/pages/Dao/Components/Erc721TokenItem";
export interface IListNftModalRef {
  open: () => void;
  close: () => void;
}
interface IListNftModal {
  list: IListItem[];
  onSelect?: (value: IListItem) => void;
}
const ListNftModal = forwardRef<IListNftModalRef, IListNftModal>((props, ref) => {
  const {list} = props;
  const {t} = useTranslation();
  // const {info: defaultToken} = useDefaultToken(address as unknown as `0x${string}`);
  const modalRef = useRef<IModalRef>(null);
  const [query, setQuery] = useState<string>("");
  const debouncedQueryValue = useDebounce<string>(query, 500);
  const showList = useMemo(() => {
    if (debouncedQueryValue) {
      return list.filter((item) => item.label.includes(debouncedQueryValue));
    }
    return list;
  }, [list, debouncedQueryValue]);
  useImperativeHandle(ref, () => ({
    open: () => modalRef.current?.refsetOpen(true),
    close: () => modalRef.current?.refsetOpen(false),
  }));
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    //console.log(e.target.value);
    setQuery(e.target.value);
  };
  // const selectItem = (item: IListItem) => {
  //   //console.log(item);
  //   onSelect && onSelect(item);
  // };
  return (
    <Modal title={t("proposals.create.selectNFT")} ref={modalRef}>
      <SearchInput defaultValue={query} onChange={handleBlur} />
      <div className="p-4 flex flex-col gap-4 max-h-[320px] overflow-y-auto">
        {showList.length === 0 ? (
          <span className="block w-full text-center">{t("common.noResults")}</span>
        ) : (
          <>
            {showList.map((item) => (
              <Erc721TokenItem contractAddress={item.value} name={item.label} />
            ))}
          </>
        )}
      </div>
    </Modal>
  );
});

export default ListNftModal;
