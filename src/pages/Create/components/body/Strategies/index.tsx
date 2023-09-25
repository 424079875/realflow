import AddressInput from "@/components/Input/AddressInput";
import FormItem from "@/components/Form/FormItem";
import Input from "@/components/library/Input";
import useIsNext from "@/pages/Create/hook/useIsNext";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setStrategiesItem} from "@/store/module/create";
import checkAddress from "@/utils/checkAddress";
import {useMemo, useState} from "react";
import {useTranslation} from "react-i18next";
import FormButton from "../../Form/FormButton";
import getTokenInfo from "@/web3/methods/getTokenInfo";
import {IChain} from "@/type/common";
import checkNumber from "@/utils/checkNumber";
import checkIsVote from "@/web3/methods/checkIsVote";

const Strategies = () => {
  const dispatch = useAppDispatch();
  const {strategiesIsNext} = useIsNext();
  const tokenAddress = useAppSelector((state) => state.create.strategies.tokenAddress);
  const symbol = useAppSelector((state) => state.create.strategies.symbol);
  const decimals = useAppSelector((state) => state.create.strategies.decimals);
  const network = useAppSelector((state) => state.create.network);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const {t} = useTranslation();
  const [error, setError] = useState<boolean>(false);
  const [errorMessage] = useState<string>("common.notAddress");
  const [decimalsError, setDecimalsError] = useState<boolean>(false);
  const [decimalsErrorMessage] = useState<string>("common.vaildNumber");
  const [showNotSupport, setShowNotSupport] = useState<boolean>(false);
  const isNext = useMemo(() => {
    return strategiesIsNext && !isLoading && !showNotSupport;
  }, [strategiesIsNext, isLoading, showNotSupport]);
  const onChangeAddress = (address: string) => {
    //console.log("address", address);
    const isAddress = checkAddress(address);
    //console.log("isAddress", isAddress);
    if (isAddress) {
      setError(false);
      getTokenBaseAndVoteInfo(address);
    } else {
      setError(true);
      setShowNotSupport(false);
    }
    dispatch(setStrategiesItem({tokenAddress: address}));
  };
  const getTokenBaseAndVoteInfo = async (address: string) => {
    setIsLoading(true);
    checkAddressIsVote(address);
    const res = await getTokenInfo(address, network as IChain);
    //console.log("getTokenBaseAndVoteInfo", res);
    res && dispatch(setStrategiesItem({symbol: res.symbol, decimals: res.decimals}));
    setIsLoading(false);
  };
  const checkAddressIsVote = async (address: string) => {
    try {
      console.log("start check is vote");

      await checkIsVote(address, network as IChain);
      setShowNotSupport(false);
    } catch (err) {
      console.log("err", err);
      setError(true);
      setShowNotSupport(true);
    }
  };
  const changeDecimals = (e: React.FocusEvent<HTMLInputElement>) => {
    const value = e.target.value;
    //console.log(value);
    const isNumber = checkNumber(value);
    setDecimalsError(!isNumber);
    dispatch(setStrategiesItem({decimals: e.target.value}));
  };
  const changeSymbol = (e: React.FocusEvent<HTMLInputElement>) => {
    dispatch(setStrategiesItem({symbol: e.target.value}));
  };
  return (
    <div>
      <div>
        <AddressInput
          formItemClassName={showNotSupport ? "!mb-0" : ""}
          placeholder="0x0000…"
          error={error}
          loading={isLoading}
          errorMsg={showNotSupport ? "" : t(errorMessage)}
          defaultValue={tokenAddress}
          label={t("create.strategies.tokenAddress")}
          modalTitle={t("common.modalDefaultTitle")}
          onChange={onChangeAddress}
        />
        {showNotSupport && (
          <div className=" pb-4 text-red-500">
            <span>{t("common.notSupportToken")},</span>
            <a
              className="underline  text-red-500 pl-2"
              href="https://github.com/OpenZeppelin/openzeppelin-contracts/blob/master/contracts/governance/utils/Votes.sol"
              target="_bank"
            >
              open Detail
            </a>
          </div>
        )}
      </div>
      <FormItem
        label={t("create.strategies.decimals")}
        isRequire
        error={decimalsError}
        errorMsg={decimalsErrorMessage}
      >
        <Input defaultValue={decimals} placeholder="18" onBlurCapture={changeDecimals} />
      </FormItem>
      <FormItem label={t("create.strategies.symbol")}>
        <Input defaultValue={symbol} placeholder="eg. SN" onBlurCapture={changeSymbol} />
      </FormItem>
      <FormButton isNext={isNext} />
    </div>
  );
};

export default Strategies;
