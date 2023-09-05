import Modal, {IModalRef} from "@/components/library/Modal";
import {forwardRef, useImperativeHandle, useMemo, useRef, useState} from "react";
import ListItem, {IListItem} from "./ListItem";
import SearchInput from "@/components/library/SearchInput";
import {useTranslation} from "react-i18next";
import {useDebounce} from "usehooks-ts";

export interface IListModalRef {
  open: () => void;
  close: () => void;
}
interface IListModal {
  title: string;
  list: IListItem[];
  onSelect?: (value: IListItem) => void;
}
const ListModal = forwardRef<IListModalRef, IListModal>((props, ref) => {
  const {title, list, onSelect} = props;
  const {t} = useTranslation();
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
    console.log(e.target.value);
    setQuery(e.target.value);
  };
  const selectItem = (item: IListItem) => {
    console.log(item);
    onSelect && onSelect(item);
  };
  return (
    <Modal title={title} ref={modalRef}>
      <SearchInput defaultValue={query} onChange={handleBlur} />
      <div className="p-4">
        {showList.length === 0 ? (
          <span className="block w-full text-center">{t("common.noResults")}</span>
        ) : (
          <>
            {showList.map((item) => (
              <ListItem
                key={item.label + new Date().getTime()}
                avatar={item.avatar}
                label={item.label}
                desc={item.desc}
                value={item.value}
                onClick={() => selectItem(item)}
              />
            ))}
          </>
        )}
      </div>
    </Modal>
  );
});

export default ListModal;
