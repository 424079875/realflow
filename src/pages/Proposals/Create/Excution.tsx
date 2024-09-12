import {useRef, useState} from "react";
import {useTranslation} from "react-i18next";
import {
  HiOutlineCash,
  HiOutlineCheck,
  HiOutlineChip,
  HiOutlineCode,
  HiOutlineShieldCheck,
} from "react-icons/hi";
import ExcutionItem from "./ExcutionItem";
import SendTokenModal, {ISendToken, ISendTokenModalRef} from "@/feature/Modal/SendTokenModal";
import TranstionItem, {ITranstionType} from "@/components/TranstionItem";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {
  resetContractCall,
  resetSendToken,
  setContractCallItem,
  setSendTokeItem,
  setTranstionList,
} from "@/store/module/proposals";
import ContractCallModal, {IContractCallModalRef} from "@/feature/Modal/ContractCallModal";
import {IContractCall, ISendTokenStore} from "@/type/store/proposals/proposalsCreat";
import {IIExploreItem} from "@/type/graph";
import SendNftModal, {ISendNftModalRef} from "@/feature/Modal/SendNftModal";

const Excution = ({overview}: {overview: IIExploreItem}) => {
  //console.log("Excution -->overview", overview);

  const {t} = useTranslation();
  const dispatch = useAppDispatch();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const sendTokenRef = useRef<ISendTokenModalRef>(null);
  const sendNftRef = useRef<ISendNftModalRef>(null);
  const contractCallModalRef = useRef<IContractCallModalRef>(null);
  const transtionList = useAppSelector((state) => state.proposals.transtionList);
  const openExcution = () => {
    setIsOpen((val) => !val);
  };
  const openSendTokenModal = () => {
    dispatch(resetSendToken());
    sendTokenRef.current?.open();
  };
  // const openSendNftModal = () => {
  //   dispatch(resetSendToken());
  //   sendNftRef.current?.open();
  // };
  const confirmSendToken = (item: ISendToken) => {
    console.log(item);
  };
  const onEditTranstion = (type: ITranstionType, info: ISendTokenStore | IContractCall) => {
    //console.log(type);
    //console.log(info);
    if (type === "token") {
      const infoTemp = info as ISendTokenStore;
      dispatch(
        setSendTokeItem({
          defaultToken: infoTemp.defaultToken,
          recipient: infoTemp.recipient,
          amout: infoTemp.amout,
          id: infoTemp.id,
          symboal: infoTemp.symboal,
        }),
      );
      sendTokenRef.current?.open();
    }
    if (type === "contract") {
      const infoTemp = info as IContractCall;
      dispatch(
        setContractCallItem({
          id: infoTemp.id,
          contractAddress: infoTemp.contractAddress,
          abi: infoTemp.abi,
          functionName: infoTemp.functionName,
          inputList: infoTemp.inputList,
          inputValues: infoTemp.inputValues,
        }),
      );
      contractCallModalRef.current?.open();
    }
  };

  const onDeleteTranstion = (type: ITranstionType, info: ISendTokenStore | IContractCall) => {
    console.log(type);
    //console.log(info);
    dispatch(setTranstionList(transtionList.filter((transtion) => transtion.id !== info.id)));
  };

  const openContractCallModal = () => {
    dispatch(resetContractCall());
    contractCallModalRef.current?.open();
  };
  return (
    <div className="bg-nav-bg p-5 rounded-xl">
      <h3>{t("proposals.create.execution")}</h3>
      <ExcutionItem
        icon={<HiOutlineChip size={20} />}
        lab={"proposals.create.timeExcution"}
        onClick={openExcution}
        afterChildred={<>{isOpen && <HiOutlineCheck size={20} />}</>}
      />
      {/* excution */}
      {isOpen && (
        <div>
          <div className="border rounded-lg mt-4">
            <ExcutionItem
              showBorder={false}
              className="border-b !rounded-none !mt-0"
              icon={<HiOutlineCash size={20} />}
              lab={"proposals.create.sendToken"}
              onClick={openSendTokenModal}
            />
            {/* <ExcutionItem
              showBorder={false}
              className="border-b !rounded-none !mt-0"
              icon={<HiOutlinePhotograph size={20} />}
              lab={"proposals.create.sendNft"}
              onClick={openSendNftModal}
            /> */}
            <ExcutionItem
              showBorder={false}
              className="!rounded-none !mt-0"
              icon={<HiOutlineCode size={20} />}
              lab={"proposals.create.contractCall"}
              onClick={openContractCallModal}
            />
          </div>
          {transtionList.length > 0 && (
            <div className="mt-6 border rounded-lg">
              {transtionList?.map((item, index) => {
                return (
                  <TranstionItem
                    showType="create"
                    showEdit
                    key={index}
                    {...item}
                    onDelete={() => onDeleteTranstion(item.type, item.info)}
                    onEdit={() => onEditTranstion(item.type, item.info)}
                  />
                );
              })}
              <div className="flex justify-between items-center px-6 py-2 border-t">
                <span>
                  <span>{transtionList.length}</span>
                  <span className="pl-2">{t("proposals.create.transactions")}</span>
                </span>
                <span className=" text-text-color">
                  <HiOutlineShieldCheck size={20} />
                </span>
              </div>
            </div>
          )}
          {/* sendTokenModal */}
          <SendTokenModal
            ref={sendTokenRef}
            timeLockAddress={overview.timelock.id}
            confirmSendToken={confirmSendToken}
          />
          {/* sendNftModal */}
          <SendNftModal ref={sendNftRef} timeLockAddress={overview.timelock.id} />
          {/* contrac call modal */}
          <ContractCallModal ref={contractCallModalRef} />
        </div>
      )}
    </div>
  );
};

export default Excution;
