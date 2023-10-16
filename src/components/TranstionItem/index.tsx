import {HiOutlineCash, HiOutlineCode, HiOutlinePencil, HiOutlineTrash} from "react-icons/hi";
import ExcutionItem from "../../pages/Proposals/Create/ExcutionItem";
import formateAddress from "@/utils/formate/formateAddress";
import {useTranslation} from "react-i18next";
import {IContractCall, ISendTokenStore, IValueInput} from "@/type/store/proposals/proposalsCreat";
import classNames from "classnames";
export type ITranstionType = "token" | "nft" | "contract";
export interface ITranstionItem {
  type: ITranstionType;
  info: ISendTokenStore | IContractCall;
  id: string;
}
export interface ITranstionItempProps extends ITranstionItem {
  showEdit?: boolean;
  className?: string;
  onEdit?: () => void;
  onDelete?: () => void;
}
const TranstionItem = (props: ITranstionItempProps) => {
  const {t} = useTranslation();
  const {type, info, showEdit = false, className = "", onDelete, onEdit} = props;
  if (type === "token") {
    const infoTemp = info as ISendTokenStore;
    return (
      <ExcutionItem
        showBorder={false}
        useTrasnlation={false}
        className={classNames(
          "!rounded-none !mt-0 border-t ",
          showEdit && "first:border-none",
          className,
        )}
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
    <>
      <ExcutionItem
        useTrasnlation={false}
        showBorder={false}
        className={classNames("!rounded-none !mt-0", className)}
        icon={
          <div>
            <HiOutlineCode size={20} />
          </div>
        }
        lab={t("proposals.create.sendContractCall", {
          address: formateAddress(infoTemp.contractAddress),
        })}
        afterChildred={
          showEdit && (
            <div className=" flex items-center gap-2">
              <HiOutlinePencil size={20} onClick={onEdit} />
              <HiOutlineTrash size={20} onClick={onDelete} />
            </div>
          )
        }
        bottomChildren={
          <>
            <div>{infoTemp.functionName}</div>
            {infoTemp.inputValues.map((i) => {
              if (!Array.isArray(i.value)) {
                return (
                  <>
                    {i.label + ":" + i.value}
                    <br></br>
                  </>
                );
              } else {
                return (i.value as IValueInput[]).map((ii) => {
                  return (
                    <>
                      {ii.label + ":" + ii.value}
                      <br></br>
                    </>
                  );
                });
              }
            })}
          </>
        }
      />
    </>
  );
};

export default TranstionItem;
