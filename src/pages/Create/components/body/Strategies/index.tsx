import useAddressList from "@/Hook/common/useAddressList";
import AddressInput from "@/components/Input/AddressInput";
import FormItem from "@/components/Form/FormItem";
import Input from "@/components/library/Input";
import useIsNext from "@/pages/Create/hook/useIsNext";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setStrategiesItem} from "@/store/module/create";
import checkAddress from "@/utils/checkAddress";
import {useState} from "react";
import {useTranslation} from "react-i18next";
import {fetchToken} from "wagmi/actions";
import FormButton from "../../Form/FormButton";

const Strategies = () => {
  const dispatch = useAppDispatch();
  const {strategiesIsNext} = useIsNext();
  const tokenAddress = useAppSelector((state) => state.create.strategies.tokenAddress);
  const symbol = useAppSelector((state) => state.create.strategies.symbol);
  const decimals = useAppSelector((state) => state.create.strategies.decimals);
  const network = useAppSelector((state) => state.create.network);
  const {t} = useTranslation();
  const [error, setError] = useState<boolean>(false);
  const [errorMessage] = useState<string>("common.notAddress");
  const addressList = useAddressList();
  const onChangeAddress = (address: string) => {
    console.log("address", address);
    const isAddress = checkAddress(address);
    console.log("isAddress", isAddress);
    setError(!isAddress);
    fetchToken({
      address: address as `0x${string}`,
      chainId: network,
    });
    dispatch(setStrategiesItem({tokenAddress: address}));
  };
  const changeDecimals = (e: React.FocusEvent<HTMLInputElement>) => {
    dispatch(setStrategiesItem({decimals: e.target.value}));
  };
  const changeSymbol = (e: React.FocusEvent<HTMLInputElement>) => {
    dispatch(setStrategiesItem({symbol: e.target.value}));
  };
  return (
    <div>
      <AddressInput
        placeholder="0x0000…"
        error={error}
        errorMsg={t(errorMessage)}
        defaultValue={tokenAddress}
        label={t("create.strategies.tokenAddress")}
        list={addressList}
        modalTitle={t("common.modalDefaultTitle")}
        onChange={onChangeAddress}
      />
      <FormItem label={t("create.strategies.decimals")}>
        <Input defaultValue={decimals} placeholder="18" onBlurCapture={changeDecimals} />
      </FormItem>
      <FormItem label={t("create.strategies.symbol")}>
        <Input defaultValue={symbol} placeholder="eg. SN" onBlurCapture={changeSymbol} />
      </FormItem>
      <FormButton isNext={strategiesIsNext} />
    </div>
  );
};

export default Strategies;
