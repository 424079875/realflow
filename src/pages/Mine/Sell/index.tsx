import {formatUnits} from "viem";
import Loading from "@/components/library/Loading";

import {useTranslation} from "react-i18next";
import Empty from "@/components/Empty";
import useData from "./hook/useData";
import {useAccount, useNetwork, useSwitchNetwork} from "wagmi";
import {useConnectModal} from "@rainbow-me/rainbowkit";
import {chainInfo} from "@/utils/constants/global";
import useCancel from "./hook/useCancel";
import {Spin} from "antd";
import {useAppSelector} from "@/store/hook";
import {Link} from "react-router-dom";

const MySell = () => {
  const {t} = useTranslation();
  const {chain} = useNetwork();
  const {isConnected} = useAccount();
  const {openConnectModal} = useConnectModal();
  const {switchNetwork} = useSwitchNetwork();
  const envChainId = chainInfo.chainId;
  const {loading, isEmpty, list} = useData();
  const {isPaying, cancelOrder} = useCancel();
  const isPc = useAppSelector((state) => state.common.isPc);

  const statuStrList = ["mine.forSale", "mine.cancelled", "mine.forSale", "mine.completed"];

  const cancelSale = async (orderId: string) => {
    if (!isConnected) {
      openConnectModal && openConnectModal();
      return;
    }
    if (chain?.id !== envChainId) {
      return switchNetwork && switchNetwork(envChainId);
    }

    await cancelOrder(orderId);
  };

  return (
    <div className="w-full lg:min-h-[calc(100vh-174px)] max-lg:min-h-[calc(100vh-258px)] max-lg:bg-[#F6F6F6]">
      <div className=" lg:max-w-screen-xl w-full sm:mx-auto px-3 lg:px-6 py-4">
        {loading && <Loading className=" text-text-color" size={24} />}
        {/* <h2 className="mt-3 mb-6 mono text-text-color !text-[28px]">{t("explore.explore")}</h2> */}

        {isEmpty && !loading && <Empty tips="explore.notData" />}
        {!loading &&
          !isEmpty &&
          (isPc ? (
            <div className="overflow-x-auto rounded-lg shadow-[0px_4px_13.5px_-3px_rgba(141,141,141,0.25)] px-6 pb-6">
              <table className="w-full table-fixed text-left">
                <thead className="text-sm border-b h-16">
                  <tr>
                    <th>{t("trade.projectName")}</th>
                    <th>{t("trade.price")}</th>
                    <th>{t("trade.quantity")}</th>
                    <th>{t("mine.status")}</th>
                    <th>{t("trade.created")}</th>
                    <th>{t("common.operate")}</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <tr className="h-2"></tr>
                  {list.map((item) => (
                    <tr key={item.orderId}>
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
                        {formatUnits(BigInt(item.soldAmount), item.tokenInfo.decimals).toString()}/
                        {formatUnits(BigInt(item.amount), item.tokenInfo.decimals).toString()}
                      </td>
                      <td>{t(statuStrList[item.status])}</td>
                      <td>{item.createdAt}</td>
                      <td>
                        <div className="flex items-center h-full">
                          {(item.status == 0 || item.status == 2) && (
                            <div
                              className="text-[#0325FF] cursor-pointer mr-4"
                              onClick={() => cancelSale(item.orderId)}
                            >
                              {t("mine.cancelSale")}
                            </div>
                          )}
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
              {list.map((item) => (
                <div className="bg-white border rounded-2xl mb-3" key={item.orderId}>
                  <div className="flex pl-3 pt-4 pr-4 pb-4 items-center">
                    <img className=" rounded-full w-6 h-6 bg-[#D9D9D9]" src={item.logo} alt="" />
                    <div className="flex-1 w-full overflow-hidden whitespace-nowrap text-[#303132] text-sm mx-1.5 text-overflow: ellipsis">
                      {item.name}
                    </div>
                    <div className="text-[#0325FF] text-sm">{t(statuStrList[item.status])}</div>
                  </div>
                  <div className="grid grid-cols-2 text-sm  gap-y-6  pb-6">
                    {["trade.price", "trade.quantity", "trade.created"].map((k, i) => (
                      <div className="pl-[42px]" key={item.orderId + i}>
                        <div className="text-black mb-2 font-semibold">{t(k)}</div>
                        <div className="text-[#303132] text-xs">
                          {
                            [
                              `${formatUnits(BigInt(item.price), item.releaseToken.decimals).toString()} ${item.releaseToken.symbol}`,
                              `${formatUnits(BigInt(item.amount), item.tokenInfo.decimals).toString()}`,
                              `${item.createdAt}`,
                            ][i]
                          }
                        </div>
                      </div>
                    ))}
                    <div className="pl-[42px]">
                      <div className="text-black mb-2 font-semibold">{t("common.operate")}</div>
                      <div className="flex items-center text-xs">
                        {(item.status == 0 || item.status == 2) && (
                          <div
                            className="text-[#0325FF] cursor-pointer mr-4"
                            onClick={() => cancelSale(item.orderId)}
                          >
                            {t("mine.cancelSale")}
                          </div>
                        )}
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
      <Spin spinning={isPaying} fullscreen />
    </div>
  );
};

export default MySell;
