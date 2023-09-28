import useEnvChainList from "@/Hook/common/useEnvChainList";
import Radio, {IChainRadioItem} from "@/components/library/Radio";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import FormButton from "../../Form/FormButton";
import {setNetwork} from "@/store/module/create";
const Network = () => {
  const dispatch = useAppDispatch();
  const chainId = useAppSelector((state) => state.create.network);
  const {envChainList} = useEnvChainList();
  //console.log("envChainList", envChainList);
  const chainRadioList = envChainList.map((item) => {
    return {
      icon: item.icon,
      label: item.name,
      value: item.chainId.toString(),
      disable: false,
    };
  });
  // console.log("chainRadioList", chainRadioList);
  const changeChain = (value: IChainRadioItem) => {
    console.log(value);
    dispatch(setNetwork(parseInt(value.value)));
  };
  return (
    <div>
      <Radio list={chainRadioList} defaultSelected={chainId.toString()} changeRadio={changeChain} />
      <FormButton classNmae="mt-4" isNext={true} />
    </div>
  );
};

export default Network;
