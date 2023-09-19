import BackButton from "@/components/Button/BackButton";
import Loading from "@/components/library/Loading";
import DraftModal, {IDarftModalRef} from "@/feature/Modal/DraftModal";
import classNames from "classnames";
import {useRef} from "react";
import {useTranslation} from "react-i18next";
import {HiOutlineCollection, HiOutlinePaperAirplane} from "react-icons/hi";
interface IHeader {
  publish?: boolean;
  isLoading?: boolean;
  onSelectDarft?: () => void;
  onPublish?: () => void;
}
const Header = (props: IHeader) => {
  const {publish = false, isLoading = false, onPublish} = props;
  const draftModal = useRef<IDarftModalRef>(null);
  const {t} = useTranslation();
  const handlePublish = () => {
    if (!publish) return;
    if (isLoading) return;
    onPublish && onPublish();
  };
  return (
    <div className=" fixed left-0 lg:left-[72px] right-0 top-0 h-[72px] z-[30] border-b bg-global-bg px-6">
      <div className="w-full h-full flex justify-between items-center">
        <div className="flex items-center gap-4">
          <BackButton />
          <h4>{t("proposals.create.headerTitle")}</h4>
        </div>
        <div className="border rounded-full flex  items-center h-[46px] text-text-color">
          <span
            className="px-4 h-full flex items-center border-r cursor-pointer"
            onClick={() => draftModal.current?.open()}
          >
            <HiOutlineCollection size={20} />
          </span>
          <div
            className={classNames(
              "flex items-center px-4",
              publish ? "cursor-pointer" : "cursor-not-allowed text-border-color",
            )}
            onClick={handlePublish}
          >
            <span className="hidden mr-2 md:inline-block">{t("proposals.create.publish")}</span>
            <span className=" rotate-90">
              {isLoading ? <Loading /> : <HiOutlinePaperAirplane size={20} />}
            </span>
          </div>
        </div>
      </div>
      <DraftModal ref={draftModal} />
    </div>
  );
};

export default Header;
