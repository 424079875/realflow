import Modal, {IModalRef} from "@/components/library/Modal";
import {forwardRef, useImperativeHandle, useMemo, useRef, useState} from "react";
import ListItem, {IListItem} from "./ListItem";
import SearchInput from "@/components/library/SearchInput";
import {useTranslation} from "react-i18next";
import {useDebounce} from "usehooks-ts";
import useDefaultToken from "@/Hook/common/useDefaultToken";
import {useAccount} from "wagmi";
export interface IListModalRef {
  open: () => void;
  close: () => void;
}
interface IListModal {
  title: string;
  list: IListItem[];
  showBalance?: boolean;
  onSelect?: (value: IListItem) => void;
}
const ListModal = forwardRef<IListModalRef, IListModal>((props, ref) => {
  const {title, list, onSelect, showBalance = false} = props;
  const {t} = useTranslation();
  const {address} = useAccount();
  const {info: defaultToken} = useDefaultToken(address as unknown as `0x${string}`);
  const modalRef = useRef<IModalRef>(null);
  const [query, setQuery] = useState<string>("");
  const debouncedQueryValue = useDebounce<string>(query, 500);
  const showList = useMemo(() => {
    if (debouncedQueryValue) {
      return list.filter((item) =>
        item.label.toLocaleLowerCase().includes(debouncedQueryValue.toLocaleLowerCase()),
      );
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
  const selectItem = (item: IListItem) => {
    //console.log(item);
    onSelect && onSelect(item);
  };

  const TokenBalance = ({balance}: {balance: string}) => {
    return <span className=" text-text-color">{balance}</span>;
  };
  return (
    <Modal title={title} ref={modalRef}>
      <SearchInput defaultValue={query} onChange={handleBlur} />
      <div className="p-4 flex flex-col gap-4 max-h-[320px] overflow-y-auto">
        {showList.length === 0 ? (
          <span className="block w-full text-center">{t("common.noResults")}</span>
        ) : (
          <>
            {showList.map((item) => (
              <ListItem
                key={item.value + new Date().getTime()}
                avatar={item.avatar}
                label={item.label}
                desc={item.desc}
                showRounded={item.value === defaultToken.value ? false : true}
                value={item.value}
                onClick={() => selectItem(item)}
              >
                {showBalance ? <TokenBalance balance={item.balance || "0"} /> : null}
              </ListItem>
            ))}
          </>
        )}
      </div>
    </Modal>
  );
});

export default ListModal;
