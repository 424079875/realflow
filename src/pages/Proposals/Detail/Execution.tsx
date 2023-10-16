import useEnvChain from "@/Hook/common/useEnvChain";
import TranstionItem from "@/components/TranstionItem";
import {ISendToken} from "@/feature/Modal/SendTokenModal";
import {IChain} from "@/type/common";
import {IContractCall, ITranstionItem, IValueInput} from "@/type/store/proposals/proposalsCreat";
import callDataToErc20Method from "@/web3/methods/callDataToErc20Method";
import callDataToMethod from "@/web3/methods/callDataToMethod";
import {formatInput, formatValue} from "@/web3/methods/getContractMethods";
import getTokenInfo from "@/web3/methods/getTokenInfo";
import {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import {HiOutlinePlay} from "react-icons/hi";
import {formatEther} from "viem";
interface IExecution {
  loading: boolean;
  calldatas: string[];
  targets: string[];
  values: string[];
}
const Execution = (props: IExecution) => {
  const {loading, calldatas, targets, values} = props;
  const [executions, setExecutions] = useState<ITranstionItem[]>([]);
  const chainInfo = useEnvChain();
  const {t} = useTranslation();
  useEffect(() => {
    if (!loading && calldatas && targets && values) {
      checkType();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [calldatas, targets, values, loading]);
  const checkType = async () => {
    const list: ITranstionItem[] = [];
    for (let i = 0; i < values.length; i++) {
      if (values[i] !== "0") {
        //send PG
        const transtionInfo: ISendToken = {
          amout: formatEther(values[i] as unknown as bigint),
          defaultToken: chainInfo.weth,
          id: chainInfo.weth + values[i],
          recipient: targets[i],
          symboal: "PG",
        };
        list.push({
          type: "token",
          id: transtionInfo.id,
          info: transtionInfo as ISendToken,
        });
      } else {
        //send erc20 or contract call
        // get calldata info
        const {
          functionName,
          inputs: inputsList,
          args,
        } = await callDataToMethod(calldatas[i], targets[i]);
        if (functionName !== "transfer" && functionName) {
          const inputs = formatInput(inputsList);

          // contract call data
          let inputValues: IValueInput[] = [];
          inputs.forEach((item, i) => {
            if (Array.isArray(item)) {
              item.forEach((ii) => {
                inputValues = formatValue(args[i][ii.methodName], ii, inputValues);
              });
            } else {
              inputValues = formatValue(args[i], item, inputValues);
            }
          });
          const transtionInfo: IContractCall = {
            id: calldatas[i],
            abi: [],
            originAbi: [],
            contractAddress: targets[i],
            functionName: functionName,
            inputList: inputs,
            inputValues: inputValues,
          };
          list.push({
            type: "contract",
            id: transtionInfo.id,
            info: transtionInfo as IContractCall,
          });
        } else {
          console.log("erc20", targets[i], values[i], calldatas[i]);
          // send erc20
          // get calldata
          const {args} = callDataToErc20Method(calldatas[i], targets[i]);
          const tokenInfo = await getTokenInfo(targets[i], chainInfo.chainId as IChain);
          const transtionInfo: ISendToken = {
            amout: formatEther(args[1] as unknown as bigint),
            defaultToken: targets[i],
            id: targets[i] + formatEther(args[1] as unknown as bigint),
            recipient: args[0],
            symboal: tokenInfo.symbol,
          };
          list.push({
            type: "token",
            id: transtionInfo.id,
            info: transtionInfo as ISendToken,
          });
        }
      }
    }
    console.log("list", list);
    setExecutions(list);
  };
  return (
    <div>
      <div className="flex items-center gap-2 text-text-color pb-4">
        <HiOutlinePlay size={20} />
        <span>{t("proposals.create.execution")}</span>
      </div>
      <div className="flex flex-col gap-4">
        {executions?.map((item) => (
          <TranstionItem
            className="!border !rounded-lg overflow-hidden"
            showEdit={false}
            key={item.id}
            type={item.type}
            info={item.info}
            id={item.id}
          />
        ))}
      </div>
    </div>
  );
};

export default Execution;
