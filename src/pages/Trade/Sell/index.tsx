import FormItem from "@/components/Form/FormItem";
import {useTranslation} from "react-i18next";
import {ConfigProvider, Select, InputNumber, InputNumberProps} from "antd";
import {useAccount, useNetwork, useSwitchNetwork} from "wagmi";
import {useConnectModal} from "@rainbow-me/rainbowkit";
import {chainInfo} from "@/utils/constants/global";
import useTokenList from "@/Hook/common/useTokenList";
import userSellTokenList from "@/Hook/common/useSellTokenList";
import FormButton from "@/pages/Create/components/Form/FormButton";
import {useMemo, useState} from "react";
import StepBox from "@/pages/Create/components/body/StepBox";
import {SellBanner} from "@/utils/constants/assets";
import {fetchBalance} from "wagmi/actions";
import {formateTwoDecimal} from "@/utils/formate/formateNumber";
import {parseUnits} from "viem";
import useSell from "../hook/useSell";

const Sell = () => {
  const {chain} = useNetwork();
  const {isConnected, address} = useAccount();
  const {openConnectModal} = useConnectModal();
  const {switchNetwork} = useSwitchNetwork();
  const envChainId = chainInfo.chainId;
  const {t} = useTranslation();
  const {tokenList} = useTokenList();
  const {tokenList: sellTokenList} = userSellTokenList();

  const [tokenAddress, setTokenAddress] = useState("");
  const [quoteTokenAddress, setQuoteTokenAddress] = useState("");
  const [quantity, setQuantity] = useState(0);
  const [price, setPrice] = useState(0);
  const [balance, setBalance] = useState("");
  const {isPaying, createOrder} = useSell();
  const changeSellToken = async (value: string) => {
    setTokenAddress(value);
    const balanceResult = await fetchBalance({
      address: address as `0x${string}`,
      token: value as `0x${string}`,
      chainId: envChainId,
    });
    const balanceTemp = balanceResult.formatted;
    setBalance(formateTwoDecimal(balanceTemp));
  };
  const changeReleaseToken = (value: string) => {
    setQuoteTokenAddress(value);
  };

  const changeQuantity: InputNumberProps["onChange"] = (value: any) => {
    setQuantity(value);
  };
  const changePrice: InputNumberProps["onChange"] = (value: any) => {
    setPrice(value);
  };

  const isConfirm = useMemo(() => {
    return tokenAddress && quoteTokenAddress && quantity && price ? true : false;
  }, [tokenAddress, quoteTokenAddress, quantity, price]);

  const create = async () => {
    if (!isConnected) {
      openConnectModal && openConnectModal();
      return;
    }
    if (chain?.id !== envChainId) {
      return switchNetwork && switchNetwork(envChainId);
    }
    const amount = parseUnits(
      quantity.toString(),
      sellTokenList.find((item) => item.address === tokenAddress)?.decimals || 18,
    ).toString();
    const _price = parseUnits(price.toString(), 18).toString();
    createOrder(tokenAddress, quoteTokenAddress, amount, _price);
  };

  return (
    <div className=" w-full md:flex md:min-h-[calc(100vh-202px)] flex-col">
      <StepBox title="trade.sell" bg="bg-[#151936]" img={SellBanner} />
      <div className="sm:max-w-screen-sm md:max-w-2xl w-full sm:mx-auto px-6 py-4">
        <ConfigProvider
          theme={{
            token: {
              // Seed Token，影响范围大
              colorPrimary: "#6D73D7",
              borderRadius: 6,
            },
          }}
        >
          <FormItem label="trade.sellToken">
            <Select
              className="w-full h-[54px]"
              onChange={changeSellToken}
              options={sellTokenList.map((d) => ({
                value: d.address,
                label: d.symbol,
              }))}
            />
          </FormItem>
          <FormItem label="trade.quantity">
            <InputNumber className="w-full py-3" min={0} max={balance} onChange={changeQuantity} />
            {tokenAddress && (
              <div className="text-xs mt-2 ml-2 text-[#939597]">
                {t("common.available")}: {balance}
              </div>
            )}
          </FormItem>
          <FormItem label="trade.getToken">
            <Select
              className="w-full  h-[54px]"
              onChange={changeReleaseToken}
              options={tokenList.map((d) => ({
                value: d.address,
                label: d.symbol,
              }))}
            />
          </FormItem>
          <FormItem label="trade.price">
            <InputNumber className="w-full py-3" min={0} onChange={changePrice} />
          </FormItem>

          {/* <FormItem label="trade.limit">
            <div className="flex items-center">
            <Input  onChange={(e) => changeName(e, 'releaseMinAmount')} />
            <div className="h-[1px] w-4 bg-[#D9D9D9] mx-3"></div>
            <Input  onChange={(e) => changeName(e, 'releaseMaxAmount')} />
            </div>
        </FormItem> */}
        </ConfigProvider>
        <div className="flex flex-col items-center pt-[190px] pb-[55px] max-w-[440px] m-auto">
          <FormButton
            classNmae="mb-6 w-full"
            loading={isPaying}
            nextText="common.confirm"
            handleNext={create}
            isNext={isConfirm}
            disabled={!isConfirm}
          />
        </div>
      </div>
    </div>
  );
};
export default Sell;
