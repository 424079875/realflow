import {useState} from "react";
import {formatUnits} from "viem";
import Loading from "@/components/library/Loading";
import Empty from "../../components/Empty";
import Input from "@/components/library/Input";
import {FiSearch} from "react-icons/fi";
import {useTranslation} from "react-i18next";
import StepBox from "../Create/components/body/StepBox";
import {TradeBanner} from "@/utils/constants/assets";
import {Link, useNavigate} from "react-router-dom";
import {Button, InputNumber, InputNumberProps, Modal} from "antd";
import useSellData from "./hook/useSellData";
import formateAddress from "@/utils/formate/formateAddress";
import {ITrade} from "@/type/trade";
import useBuy from "./hook/useBuy";
import {useAccount, useNetwork, useSwitchNetwork} from "wagmi";
import {useConnectModal} from "@rainbow-me/rainbowkit";
import {chainInfo} from "@/utils/constants/global";
import {useAppSelector} from "@/store/hook";

const Trade = () => {
  const {t} = useTranslation();
  const isPc = useAppSelector((state) => state.common.isPc);

  const {chain} = useNetwork();
  const {isConnected} = useAccount();
  const {openConnectModal} = useConnectModal();
  const {switchNetwork} = useSwitchNetwork();
  const envChainId = chainInfo.chainId;
  const {loading, isEmpty, list, getGraph} = useSellData();
  const navigate = useNavigate();
  const [currentItem, setCurrentTiem] = useState<ITrade>();
  const [open, setOpen] = useState(false);
  const [quantity, setQuantity] = useState();
  const {isPaying, createOrder} = useBuy();
  const changeSearch = (e: React.FocusEvent<HTMLInputElement>) => {
    getGraph(e.target.value);
  };

  const showModal = (item: ITrade) => {
    setOpen(true);
    setCurrentTiem(item);
  };
  const handleOk = async () => {
    if (!quantity) return;
    if (!isConnected) {
      openConnectModal && openConnectModal();
      return;
    }
    if (chain?.id !== envChainId) {
      return switchNetwork && switchNetwork(envChainId);
    }
    await createOrder(currentItem!, quantity);
    setOpen(false);
  };

  const handleCancel = () => {
    setOpen(false);
  };

  const changeQuantity: InputNumberProps["onChange"] = (value: any) => {
    setQuantity(value);
  };
  return (
    <div className="w-full lg:min-h-[calc(100vh-174px)] max-lg:min-h-[calc(100vh-258px)] max-lg:bg-[#F6F6F6]">
      <StepBox title="common.transaction" bg="bg-[#09090E]" img={TradeBanner} />
      <div className=" lg:max-w-screen-xl w-full sm:mx-auto px-3 lg:px-6 py-4">
        <div className="flex items-center lg:mb-6 mb-3 gap-7">
          <Input
            className="max-w-[282px] h-[36px] text-sm"
            prepend={<FiSearch className="ml-4" size={20} />}
            placeholder={t("common.search")}
            onChange={changeSearch}
          />
          {/* <div className="border rounded-md w-32 h-9"><Filter status="" changeStatua={changeStatua} /></div> */}
          <Button
            onClick={() => navigate("/sell")}
            type="primary"
            className="bg-[#0325FF] w-32 h-9 rounded-lg"
          >
            {t("trade.sell")}
          </Button>
        </div>

        {loading && <Loading className=" text-text-color" size={24} />}
        {/* <h2 className="mt-3 mb-6 mono text-text-color !text-[28px]">{t("explore.explore")}</h2> */}

        {isEmpty && !loading && <Empty tips="explore.notData" />}
        {!loading &&
          !isEmpty &&
          (isPc ? (
            <div className="overflow-x-auto rounded-lg shadow-[0px_4px_13.5px_-3px_rgba(141,141,141,0.25)] max-lg: pl-3 lg:px-6 pb-6">
              <table className="w-full text-left">
                <thead className="text-sm border-b h-16">
                  <tr>
                    <th className="min-w-[100px]">{t("trade.projectName")}</th>
                    <th className="min-w-[100px]">{t("trade.price")}</th>
                    <th className="min-w-[100px]">{t("trade.quantity")}</th>
                    <th className="min-w-[120px]">{t("trade.sellingUsers")}</th>
                    <th className="sticky right-0 bg-white min-w-[100px]">{t("common.operate")}</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <tr className="h-2"></tr>
                  {list.map((item, index) => (
                    <tr key={item.releaseID + index}>
                      <td>
                        <div className="py-2 pr-4 flex items-center">
                          <img
                            className=" rounded-full mr-3 w-6 h-6 bg-[#D9D9D9]"
                            src={item.logo}
                            alt=""
                          />
                          <div>{item.name} </div>
                        </div>
                      </td>
                      <td>
                        {formatUnits(BigInt(item.price), item.releaseToken.decimals).toString()}{" "}
                        {item.releaseToken.symbol}
                      </td>
                      <td>
                        {parseInt(
                          formatUnits(BigInt(item.amount || "0"), item.tokenInfo.decimals || 18),
                        ) -
                          parseInt(
                            formatUnits(
                              BigInt(item.soldAmount || "0"),
                              item.tokenInfo.decimals || 18,
                            ),
                          )}
                      </td>
                      {/* <td>{formatUnits(BigInt(item.soldAmount),item.tokenInfo.decimals).toString()}/{formatUnits(BigInt(item.amount),item.tokenInfo.decimals).toString()}</td> */}
                      <td>{formateAddress(item.seller)}</td>
                      <td className="sticky right-0 bg-white">
                        <div className="flex items-center h-full">
                          <div
                            className="text-[#0325FF] mr-4 cursor-pointer"
                            onClick={() => showModal(item)}
                          >
                            {t("trade.buy")}
                          </div>
                          <Link className="text-[#0325FF]" to={`/invest/${item.releaseID}`}>
                            {t("common.detail")}
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="pb-4">
              {list.map((item, index) => (
                <div className="bg-white border rounded-2xl mb-3" key={item.releaseID + index}>
                  <div className="flex pl-3 pt-4 pr-4 pb-4 items-center">
                    <img className=" rounded-full w-6 h-6 bg-[#D9D9D9]" src={item.logo} alt="" />
                    <div className="flex-1 w-full overflow-hidden whitespace-nowrap text-[#303132] text-sm mx-1.5 text-overflow: ellipsis">
                      {item.name}
                    </div>
                    {/* <div className='text-[#0325FF] text-sm'>{t(statuStrList[item.status])}</div> */}
                  </div>
                  <div className="grid grid-cols-2 text-sm  gap-y-6  pb-6">
                    {["trade.price", "trade.quantity", "trade.sellingUsers"].map((k, i) => (
                      <div className="pl-[42px]" key={item.releaseID + index + i}>
                        <div className="text-black mb-2 font-semibold">{t(k)}</div>
                        <div className="text-[#303132]">
                          {
                            [
                              `${formatUnits(BigInt(item.price), item.releaseToken.decimals).toString()} ${item.releaseToken.symbol}`,
                              `${parseInt(formatUnits(BigInt(item.amount || "0"), item.tokenInfo.decimals || 18)) - parseInt(formatUnits(BigInt(item.soldAmount || "0"), item.tokenInfo.decimals || 18))}`,
                              // `${formatUnits(BigInt(item.amount),item.tokenInfo.decimals).toString()}`,
                              `${formateAddress(item.seller)}`,
                            ][i]
                          }
                        </div>
                      </div>
                    ))}
                    <div className="pl-[42px]">
                      <div className="text-black mb-2 font-semibold">{t("common.operate")}</div>
                      <div className="flex items-center">
                        <div
                          className="text-[#0325FF] mr-4 cursor-pointer"
                          onClick={() => showModal(item)}
                        >
                          {t("trade.buy")}
                        </div>
                        <Link className="text-[#0325FF]" to={`/invest/${item.releaseID}`}>
                          {t("common.detail")}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
      </div>
      <Modal
        title={t("trade.buy")}
        open={open}
        width={320}
        maskClosable={false}
        onOk={handleOk}
        confirmLoading={isPaying}
        onCancel={handleCancel}
      >
        <div className="my-10 flex items-center">
          <div className="mr-4 whitespace-nowrap">{t("trade.quantity")}</div>
          <InputNumber
            className="w-full py-1"
            value={quantity}
            min={0}
            max={
              parseInt(
                formatUnits(
                  BigInt(currentItem?.amount || "0"),
                  currentItem?.tokenInfo.decimals || 18,
                ),
              ) -
              parseInt(
                formatUnits(
                  BigInt(currentItem?.soldAmount || "0"),
                  currentItem?.tokenInfo.decimals || 18,
                ),
              )
            }
            onChange={changeQuantity}
            suffix={currentItem?.name}
          />
        </div>
      </Modal>
    </div>
  );
};

export default Trade;
