import Modal, {IModalRef} from "@/components/library/Modal";
import {IDraftItem} from "@/type/common";
import {forwardRef, useImperativeHandle, useMemo, useRef} from "react";
import DraftItem from "./DraftItem";
import {useTranslation} from "react-i18next";
export interface IDarftModalRef {
  open: () => void;
  close: () => void;
}
interface IDraftModal {
  dao?: string;
  onSelect?: () => void;
}
const DraftModal = forwardRef<IDarftModalRef, IDraftModal>((props, ref) => {
  const {dao} = props;
  const {t} = useTranslation();
  const modalRef = useRef<IModalRef>(null);
  const draftList = JSON.parse(localStorage.getItem("draft") || "[]") as IDraftItem[];
  // const [currentDarftList, setCurrentDarftList] = useState<IDraftItem[]>([]);
  useImperativeHandle(ref, () => ({
    open: () => modalRef.current?.refsetOpen(true),
    close: () => modalRef.current?.refsetOpen(false),
  }));
  const currentDarftList = useMemo(() => {
    return draftList.filter((item) => item.dao === dao);
  }, [draftList, dao]);
  return (
    <Modal ref={modalRef} title={t("proposals.create.drafts")}>
      {currentDarftList.length === 0 ? (
        <span className="block text-center p-6">{t("proposals.create.empty")}</span>
      ) : (
        <>
          {currentDarftList.map((item) => (
            <DraftItem
              key={item.draftId + item.title + item.dao}
              title={item.title}
              draftId={item.draftId}
              daoAddress={item.dao}
            />
          ))}
        </>
      )}
    </Modal>
  );
});

export default DraftModal;
