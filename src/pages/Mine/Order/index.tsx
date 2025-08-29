import {formatUnits} from "viem";
import Loading from "@/components/library/Loading";

import {useTranslation} from "react-i18next";

import Empty from "@/components/Empty";
import useData from "./hook";
import formateAddress from "@/utils/formate/formateAddress";
import {useAppSelector} from "@/store/hook";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);
const MyOrder = () => {
  const {t} = useTranslation();
  const isPc = useAppSelector((state) => state.common.isPc);
  const {loading, isEmpty, list} = useData();
  const orderTypeStr = ["mine.subscription", "mine.buy", "mine.sell"];
  const orderStautStr = ["common.fail", "common.success"];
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
              <table className="w-full table-auto text-left gap-4">
                <thead className="text-sm border-b h-16">
                  <tr>
                    <th>{t("mine.orderNo")}</th>
                    <th>{t("trade.projectName")}</th>
                    <th>{t("mine.type")}</th>
                    <th>{t("mine.price")}</th>
                    <th>{t("mine.amount")}</th>
                    <th>{t("mine.totalAmount")}</th>
                    <th>{t("mine.tradeAddress")}</th>
                    <th>{t("mine.status")}</th>
                    <th>{t("mine.createTime")}</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <tr className="h-4"></tr>
                  {list.map((item) => (
                    <tr key={item.id} className="h-12">
                      <td>{item.id}</td>
                      <td>{item.tokenInfo.symbol}</td>
                      <td>{t(orderTypeStr[item.orderType])}</td>
                      <td>
                        {formatUnits(BigInt(item.price), 18).toString()} {item.releaseToken.symbol}
                      </td>
                      <td>
                        {formatUnits(BigInt(item.amount), item.tokenInfo.decimals).toString()}{" "}
                        {item.tokenInfo.symbol}
                      </td>
                      <td>
                        {formatUnits(BigInt(item.value), item.releaseToken.decimals).toString()}
                      </td>
                      <td>{formateAddress(item.userAddress)}</td>
                      <td>{t(orderStautStr[item.status])}</td>
                      <td>{dayjs.utc(item.createdAt).local().format("YYYY-MM-DD HH:mm:ss")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="pb-4">
              {list.map((item) => (
                <div className="bg-white border rounded-2xl mb-2" key={item.id}>
                  <div className="flex pl-3 py-3 pr-4 items-center border-b">
                    <div className="flex-1 w-full overflow-hidden whitespace-nowrap text-[#303132] text-xs mx-1.5 text-overflow: ellipsis">
                      {t("mine.orderNo")}:{item.id}
                    </div>
                    <div className="text-[#0325FF] text-sm">{t(orderStautStr[item.status])}</div>
                  </div>
                  <div className="grid grid-cols-2 text-sm  gap-y-4  py-6">
                    {[
                      "mine.type",
                      "mine.price",
                      "mine.amount",
                      "mine.totalAmount",
                      "mine.tradeAddress",
                      "mine.createTime",
                    ].map((k, i) => (
                      <div className="pl-[18px]" key={item.id + i}>
                        <div className="text-black mb-2 font-semibold">{t(k)}</div>
                        <div className="text-[#303132]">
                          {
                            [
                              `${t(orderTypeStr[item.orderType])}`,
                              `${formatUnits(BigInt(item.price), 18).toString()} ${item.releaseToken.symbol}`,
                              `${formatUnits(BigInt(item.amount), item.tokenInfo.decimals).toString()} ${item.tokenInfo.symbol}`,
                              `${formatUnits(BigInt(item.value), item.releaseToken.decimals).toString()}`,
                              `${formateAddress(item.userAddress)}`,
                              `${dayjs.utc(item.createdAt).local().format("YYYY-MM-DD HH:mm:ss")}`,
                            ][i]
                          }
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
      </div>
    </div>
  );
};

export default MyOrder;
