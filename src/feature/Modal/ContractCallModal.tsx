import FormItem from "@/components/Form/FormItem";
import AddressInput from "@/components/Input/AddressInput";
import Button from "@/components/library/Button";
import Input from "@/components/library/Input";
import Modal, {IModalRef} from "@/components/library/Modal";
import Select, {ISelectItemProps} from "@/components/library/Select";
import {IContractCall, ITranstionItem, IValueInput} from "@/type/store/proposals/proposalsCreat";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setContractCallItem, setTranstionList} from "@/store/module/proposals";
import {Message} from "@/utils/toast";
import {formatInput, formatValue, getContractMethods} from "@/web3/methods/getContractMethods";
import {forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState} from "react";
import {useTranslation} from "react-i18next";
import checkAddress from "@/utils/checkAddress";
import classNames from "classnames";
export interface IContractCallModalRef {
  open: () => void;
  close: () => void;
}
interface IContractCallModal {
  // onConfirm?: (contractCall:IValueInput[]) => void;
  onConfirm?: () => void;
}
const ContractCallModal = forwardRef<IContractCallModalRef, IContractCallModal>((props, ref) => {
  const {t} = useTranslation();
  const dispatch = useAppDispatch();
  const {onConfirm} = props;
  const modalRef = useRef<IModalRef>(null);
  const abiList = useAppSelector((state) => state.proposals.contractCall.abi);
  const functionName = useAppSelector((state) => state.proposals.contractCall.functionName);
  console.log("function modal name", functionName);
  const inputList = useAppSelector((state) => state.proposals.contractCall.inputList);
  const inputValues = useAppSelector((state) => state.proposals.contractCall.inputValues);
  const contractAddress = useAppSelector((state) => state.proposals.contractCall.contractAddress);
  const trasntionId = useAppSelector((state) => state.proposals.contractCall.id);
  const originAbi = useAppSelector((state) => state.proposals.contractCall.originAbi);
  const transtionList = useAppSelector((state) => state.proposals.transtionList);
  // const [contractAddress, setContractAddress] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isEmpty, setIsEmpty] = useState<boolean>(false);
  useEffect(() => {
    const getAbiItem = async () => {
      setIsLoading(true);
      const {originAbi, abi} = await getContractMethods(contractAddress);
      //console.log("abi", abi);
      // setAbiList(abi);
      dispatch(
        setContractCallItem({
          abi: abi,
          originAbi,
          functionName: functionName ?? abi[0]?.method,
        }),
      );
      setIsLoading(false);
      setIsEmpty(abi.length === 0);
    };
    if (contractAddress) {
      getAbiItem();
    }
  }, [contractAddress, dispatch, functionName]);
  useEffect(() => {
    //console.log("change");
    const formateInputs = () => {
      //console.log("change", functionName);
      const list = formatInput(abiList.find((item) => item.method === functionName)?.inputs || []);
      dispatch(
        setContractCallItem({
          inputList: list,
          inputValues: trasntionId ? inputValues : [],
        }),
      );
    };
    if (abiList && functionName) {
      formateInputs();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [abiList, functionName]);

  const methodList = useMemo(() => {
    return abiList.map((item) => {
      return {
        id: item.method,
        name: item.method,
        value: item.method,
      };
    });
  }, [abiList]);
  const changeSelect = (value: ISelectItemProps) => {
    // setSelectMehod(value.value);
    dispatch(setContractCallItem({functionName: value.value}));
  };
  const changeContractAddress = (address: string) => {
    if (checkAddress(address)) {
      dispatch(
        setContractCallItem({
          contractAddress: address,
        }),
      );
    } else {
      dispatch(
        setContractCallItem({
          abi: [],
          originAbi: [],
          contractAddress: "",
        }),
      );
      setIsEmpty(true);
    }
  };
  const confirmContractCall = () => {
    //console.log("inputValues", inputValues);
    if (abiList.length == 0) return Message.error(t("proposals.create.notAbi"));
    if (!functionName) return Message.error(t("proposals.create.notMethod"));
    if (inputList.length !== inputValues.length) return Message.error(t("create.reuqire"));
    const transtionListTemp = JSON.parse(JSON.stringify(transtionList)) as ITranstionItem[];
    const newId = contractAddress + functionName + inputValues.map((item) => item.value).join("");
    const id = trasntionId ?? newId;
    //console.log("id", id);
    const index = transtionListTemp.findIndex((transtion) => transtion.id === id);
    //console.log("index", index);
    if (index !== -1) {
      transtionListTemp[index].id = newId;
      transtionListTemp[index].info = {
        id: newId,
        abi: abiList,
        originAbi: originAbi,
        contractAddress,
        functionName,
        inputList,
        inputValues,
      };
    } else {
      transtionListTemp.push({
        id: newId,
        type: "contract",
        info: {
          id: newId,
          originAbi: originAbi,
          abi: abiList,
          contractAddress,
          functionName,
          inputList,
          inputValues,
        } as IContractCall,
      });
    }
    onConfirm && onConfirm();
    dispatch(setTranstionList(transtionListTemp));
    modalRef.current?.refsetOpen(false);
  };
  const changeInputValue = (value: string, item: IValueInput) => {
    dispatch(
      setContractCallItem({
        inputValues: formatValue(value, item, inputValues),
      }),
    );
  };
  useImperativeHandle(ref, () => ({
    open: () => modalRef.current?.refsetOpen(true),
    close: () => modalRef.current?.refsetOpen(false),
  }));

  const renderInput = (item: IValueInput, key: string) => {
    const defaultValue = inputValues
      .map((input) => {
        if (input.label === item.label) return input;
        if (input.label === item.parent?.label) {
          return (input.value as IValueInput[])
            .map((child) => {
              if (child.label == item.label) return child;
            })
            .filter((x) => !!x)[0];
        }
      })
      .filter((x) => !!x)[0];
    if (item.type === "address") {
      return (
        <AddressInput
          key={key}
          defaultValue={defaultValue?.value as string}
          onChange={(address: string) => changeInputValue(address, item)}
          label={item.label}
        />
      );
    }
    return (
      <FormItem label={item.label} key={key}>
        <Input
          defaultValue={defaultValue?.value as string}
          onBlurCapture={(e: React.FocusEvent<HTMLInputElement>) =>
            changeInputValue(e.target.value, item)
          }
        />
      </FormItem>
    );
  };

  return (
    <Modal title={t("proposals.create.contractCallModal")} ref={modalRef}>
      <div className="p-6">
        <AddressInput
          error={isEmpty}
          errorMsg="proposals.create.notAbi"
          loading={isLoading}
          defaultValue={contractAddress}
          label={"proposals.create.contractAddress"}
          onChange={changeContractAddress}
        />
        {abiList.length > 0 && (
          <div className="max-h-[500px] overflow-y-auto">
            <FormItem label={"proposals.create.method"}>
              <Select
                className="!p-4"
                list={methodList}
                defaultSelect={functionName}
                onChange={changeSelect}
              />
            </FormItem>

            {inputList.map((item, index) => {
              if (Array.isArray(item)) {
                return item.map((i, j) => renderInput(i, i.label + index + j));
              } else {
                return renderInput(item, item.label + index);
              }
            })}
          </div>
        )}
        <Button
          className={classNames(
            "w-full h-[56px] rounded-xl bg-primary-color border-none text-white mb-5",
            isEmpty || !contractAddress
              ? "!bg-btn-disabled-color md:hover:!bg-btn-disabled-color"
              : "",
          )}
          disabled={isEmpty || !contractAddress}
          loading={isLoading}
          onClick={confirmContractCall}
        >
          {t("common.confirm")}
        </Button>
      </div>
    </Modal>
  );
});

export default ContractCallModal;
