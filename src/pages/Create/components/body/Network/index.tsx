import useEnvChainList from "@/Hook/common/useEnvChainList";
import Radio, {IChainRadioItem} from "@/components/library/Radio";
import {useAppSelector} from "@/store/hook";
import FormButton from "../../Form/FormButton";
const Network = () => {
  const chainId = useAppSelector((state) => state.create.network);
  const envChainList = useEnvChainList();
  //console.log("envChainList", envChainList);
  const chainRadioList = envChainList.map((item) => {
    return {
      icon: item.icon,
      label: item.name,
      value: item.chainId.toString(),
      disable: false,
    };
  });
  const changeChain = (value: IChainRadioItem) => {
    console.log(value);
  };
  return (
    <div>
      <Radio list={chainRadioList} defaultSelected={chainId.toString()} changeRadio={changeChain} />
      <FormButton classNmae="mt-4" isNext={true} />
    </div>
  );
};

export default Network;
