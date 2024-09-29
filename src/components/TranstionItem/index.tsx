import {
  HiOutlineCash,
  HiOutlineChevronDown,
  HiOutlineCode,
  HiOutlinePencil,
  HiOutlineTrash,
} from "react-icons/hi";
import ExcutionItem from "../../pages/Proposals/Create/ExcutionItem";
import formateAddress from "@/utils/formate/formateAddress";
import {useTranslation} from "react-i18next";
import {IContractCall, ISendTokenStore} from "@/type/store/proposals/proposalsCreat";
import classNames from "classnames";
import {useState} from "react";
import TranstionItemMore from "./TranstionItemMore";
export type ITranstionType = "token" | "nft" | "contract";
export interface ITranstionItem {
  type: ITranstionType;
  info: ISendTokenStore | IContractCall;
  id: string;
}
export interface ITranstionItempProps extends ITranstionItem {
  showType?: "create" | "detail";
  showEdit?: boolean;
  className?: string;
  onEdit?: () => void;
  onDelete?: () => void;
}
const TranstionItem = (props: ITranstionItempProps) => {
  const {t} = useTranslation();
  const {
    type,
    info,
    showEdit = false,
    className = "",
    showType = "create",
    onDelete,
    onEdit,
  } = props;
  const [showMore, setShowMore] = useState<boolean>(false);
  const changeShowMore = () => {
    if (type !== "contract") return;
    setShowMore(!showMore);
  };
  if (type === "token") {
    const infoTemp = info as ISendTokenStore;
    return (
      <ExcutionItem
        showBorder={false}
        useTrasnlation={false}
        className={classNames("!mt-0 border", showEdit && "first:border-none", className)}
        icon={
          <div className=" text-secourd-text-color">
            <HiOutlineCash size={20} />
          </div>
        }
        lab={t("proposals.create.sendTokenTranstion", {
          amout: infoTemp.amout,
          symbal: infoTemp.symboal,
          address: formateAddress(infoTemp.recipient),
        })}
        afterChildred={
          showEdit && (
            <div className=" flex items-center gap-2">
              <HiOutlinePencil size={20} onClick={onEdit} />
              <HiOutlineTrash size={20} onClick={onDelete} />
            </div>
          )
        }
      />
    );
  }
  // if (type === "nft") {
  //   return (
  //     <ExcutionItem
  //       showBorder={false}
  //       useTrasnlation={false}
  //       className="!rounded-none !mt-0"
  //       icon={
  //         <div>
  //           <HiOutlinePhotograph size={20} />
  //         </div>
  //       }
  //       lab={t("proposals.create.sendNftTranstion", {
  //         nftName: info.nftName,
  //         nftId: info.id,
  //         address: formateAddress(info.recipient),
  //       })}
  //       afterChildred={
  //         <div className=" flex items-center gap-2">
  //           <HiOutlinePencil size={20} onClick={onEdit} />
  //           <HiOutlineTrash size={20} onClick={onDelete} />
  //         </div>
  //       }
  //     />
  //   );
  // }
  const infoTemp = info as IContractCall;
  return (
    <div
      className={classNames(
        showType === "detail" && "flex flex-col border rounded-lg",
        showType === "create" && " border-t first-of-type:border-t-0",
      )}
    >
      <ExcutionItem
        useTrasnlation={false}
        showBorder={false}
        className={classNames("!rounded-none !mt-0 ", className)}
        icon={
          <div>
            <HiOutlineCode size={20} />
          </div>
        }
        onClick={changeShowMore}
        lab={t("proposals.create.sendContractCall", {
          address: formateAddress(infoTemp.contractAddress),
        })}
        afterChildred={
          showEdit ? (
            <div className=" flex items-center gap-2">
              <HiOutlinePencil size={20} onClick={onEdit} />
              <HiOutlineTrash size={20} onClick={onDelete} />
            </div>
          ) : (
            <span
              className={classNames(
                "transition-all duration-150",
                showMore ? "rotate-180" : "rotate-0",
              )}
            >
              <HiOutlineChevronDown size={18} className="text-text-color" />
            </span>
          )
        }
        bottomChildren={
          <TranstionItemMore
            showMore={showType === "create" ? true : showMore}
            infoTemp={infoTemp}
          />
        }
      />
    </div>
  );
};

export default TranstionItem;
