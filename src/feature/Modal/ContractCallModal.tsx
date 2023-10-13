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
import {getContractMethods} from "@/web3/methods/getContractMethods";
import {forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState} from "react";
import {useTranslation} from "react-i18next";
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
          functionName: abi[0]?.method,
        }),
      );
      setIsLoading(false);
      setIsEmpty(abi.length === 0);
    };
    if (contractAddress) {
      getAbiItem();
    }
  }, [contractAddress, dispatch]);
  useEffect(() => {
    //console.log("change");
    const formateInputs = () => {
      //console.log("change", functionName);
      const valueInputs = abiList.find((item) => item.method === functionName)?.inputs || [];
      const list = valueInputs.map((item) => {
        const p = {
          label: `${item.name} (${item.type})`,
          type: item.type,
          value: "",
          methodName: item.name,
        };
        if (item.components) {
          return item.components.map((i, index) => {
            return {
              label: `${i.name} (${i.type})`,
              type: i.type,
              value: "",
              methodName: i.name,
              parent: p,
              index: index,
            };
          });
        }
        return p;
      });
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
    dispatch(
      setContractCallItem({
        contractAddress: address,
      }),
    );
  };
  const confirmContractCall = () => {
    //console.log("inputValues", inputValues);
    if (inputList.length !== inputValues.length) return Message.error(t("create.reuqire"));
    const transtionListTemp = JSON.parse(JSON.stringify(transtionList)) as ITranstionItem[];
    const id = trasntionId
      ? trasntionId
      : contractAddress + functionName + inputValues.map((item) => item.value).join("");
    //console.log("id", id);
    const index = transtionListTemp.findIndex((transtion) => transtion.id === id);
    //console.log("index", index);
    if (index !== -1) {
      transtionListTemp[index].info = {
        id: contractAddress + functionName + inputValues.map((item) => item.value).join(""),
        abi: abiList,
        originAbi: originAbi,
        contractAddress,
        functionName,
        inputList,
        inputValues,
      };
    } else {
      transtionListTemp.push({
        id: id,
        type: "contract",
        info: {
          id: id,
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
    const itemTemp = JSON.parse(JSON.stringify(item.parent ?? item));
    const newList = JSON.parse(JSON.stringify(inputValues)) as IValueInput[];
    const selectItem = newList.find(
      (inputs) => inputs.methodName === (item.parent ?? item).methodName,
    );
    if (selectItem) {
      if (selectItem.type == "tuple") {
        const childItem = (selectItem.value as IValueInput[]).find(
          (element) => element.methodName === item.methodName,
        );
        if (childItem) {
          childItem.value = value;
        } else {
          const childTemp = JSON.parse(JSON.stringify(item));
          childTemp.value = value;
          (selectItem.value as IValueInput[]).push(childTemp);
        }
      } else {
        selectItem.value = value;
      }
    } else {
      if (itemTemp.type == "tuple") {
        const childTemp = JSON.parse(JSON.stringify(item));
        childTemp.value = value;
        itemTemp.value = [childTemp];
      } else {
        itemTemp.value = value;
      }
      newList.push(itemTemp);
    }
    dispatch(
      setContractCallItem({
        inputValues: newList,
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
    console.log(defaultValue);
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
          <div className="max-h-[300px] overflow-y-auto">
            <FormItem label={"proposals.create.method"}>
              <Select
                className=" !pl-0"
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
        <div className="h-[46px]">
          <Button className="w-full" onClick={confirmContractCall}>
            {t("common.confirm")}
          </Button>
        </div>
      </div>
    </Modal>
  );
});

export default ContractCallModal;
