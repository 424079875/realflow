import {formatUnits} from "viem";
import Loading from "@/components/library/Loading";

import {useTranslation} from "react-i18next";

import {Link} from "react-router-dom";
import Empty from "@/components/Empty";
import useData from "./hook/useData";
import {useAppSelector} from "@/store/hook";
import {Tooltip} from "antd";

const MyProject = () => {
  const {t, i18n} = useTranslation();
  const isPc = useAppSelector((state) => state.common.isPc);
  const currentLang = i18n.language; // 返回如 "en", "zh-CN"

  const {loading, isEmpty, list} = useData();
  const statuStrList = [
    "mine.reviewIng",
    "mine.reviewSuc",
    "mine.reviewFailed",
    "mine.subscriptioning",
    "mine.subscriptioned",
  ];
  return (
    <div className="w-full md:flex max-lg:min-h-[calc(100vh-258px)] lg:min-h-[calc(100vh-174px)] max-lg:bg-[#F6F6F6] flex-col">
      <div className="sm:max-w-screen-sm md:max-w-screen-xl w-full sm:mx-auto  px-3 lg:px-6 py-4">
        {loading && <Loading className=" text-text-color" size={24} />}
        {/* <h2 className="mt-3 mb-6 mono text-text-color !text-[28px]">{t("explore.explore")}</h2> */}

        {isEmpty && !loading && <Empty tips="explore.notData" />}
        {!loading &&
          !isEmpty &&
          (isPc ? (
            <div className="overflow-x-auto rounded-lg shadow-[0px_4px_13.5px_-3px_rgba(141,141,141,0.25)] px-6 pb-6">
              <table className="w-full table-fixed text-left gap-4">
                <thead className="text-sm border-b h-16">
                  <tr>
                    <th>{t("explore.projectName")}</th>
                    <th>{t("explore.price")}</th>
                    <th>{t("create.profile.collectNum")}</th>
                    <th>{t("create.profile.collectProgress")}</th>
                    <th className="w-1/4">{t("create.profile.expectedReturns")}</th>
                    <th>{t("common.status")}</th>
                    <th className="w-1/12">{t("common.operate")}</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <tr className="h-2"></tr>
                  {list.map((item, index) => (
                    <tr key={item.id + index}>
                      <td>
                        <div className="flex items-center py-2 pr-2">
                          <img
                            className=" rounded-full mr-3 w-6 h-6 bg-[#D9D9D9]"
                            src={item.projectLogo}
                            alt=""
                          />
                          <span className="overflow-hidden overflow-ellipsis whitespace-nowrap">
                            {item.projectSymbol}
                          </span>
                        </div>
                      </td>
                      <td className="pr-3 overflow-hidden overflow-ellipsis whitespace-nowrap">
                        {formatUnits(BigInt(item.releasePrice), 18).toString()}{" "}
                        {item.releaseToken.symbol}
                      </td>
                      <td className="pr-3 overflow-hidden overflow-ellipsis whitespace-nowrap">
                        {formatUnits(
                          BigInt(item.releaseAmount),
                          item.releaseToken.decimals,
                        ).toString()}
                      </td>
                      <td className="pr-3 overflow-hidden overflow-ellipsis whitespace-nowrap">
                        {(
                          (1 -
                            (parseInt(item.releaseAmount) -
                              parseInt(item.currentReleaseAmount || "18")) /
                              parseInt(item.releaseAmount)) *
                          100
                        ).toFixed(2)}
                        %
                      </td>
                      <td className="w-1/4 pr-3 overflow-hidden overflow-ellipsis whitespace-nowrap">
                        <Tooltip
                          placement="topLeft"
                          className="overflow-hidden overflow-ellipsis whitespace-nowrap"
                          title={
                            currentLang === "en" ? item.expectedRevenueEn : item.expectedRevenueCn
                          }
                        >
                          <span>
                            {currentLang === "en" ? item.expectedRevenueEn : item.expectedRevenueCn}
                          </span>
                        </Tooltip>
                      </td>
                      <td>{t(statuStrList[item.status])}</td>
                      <td>
                        <Link
                          className="text-[#0325FF]"
                          key={item.id + "-detail-btn"}
                          to={`/invest/${item.id}`}
                        >
                          {t("common.detail")}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="pb-4">
              {list.map((item) => (
                <Link key={item.id + "-detail-btn"} to={`/invest/${item.id}`}>
                  <div className="bg-white border rounded-2xl mb-3">
                    <div className="flex pl-3 pt-4 pr-4 pb-4 items-center">
                      <img
                        className=" rounded-full w-6 h-6 bg-[#D9D9D9]"
                        src={item.projectLogo}
                        alt=""
                      />
                      <div className="flex-1 text-[#303132] text-sm mx-1.5">
                        {item.projectSymbol}
                      </div>
                      <div className="text-[#0325FF] text-sm">{t(statuStrList[item.status])}</div>
                    </div>
                    <div className="grid grid-cols-2 text-sm  gap-y-6  pb-6">
                      {[
                        "explore.price",
                        "create.profile.collectNum",
                        "create.profile.collectProgress",
                        "create.profile.expectedReturns",
                      ].map((k, i) => (
                        <div className="pl-[42px]" key={item.id + i + "-detail-btn"}>
                          <div className="text-black mb-2 font-semibold">{t(k)}</div>
                          <div className="text-[#303132] overflow-hidden overflow-ellipsis whitespace-nowrap">
                            {
                              [
                                `${formatUnits(BigInt(item.releasePrice), 18).toString()} ${item.releaseToken.symbol}`,
                                `${formatUnits(BigInt(item.releaseAmount), item.releaseToken.decimals).toString()}`,
                                `${((1 - (parseInt(item.releaseAmount) - parseInt(item.currentReleaseAmount)) / parseInt(item.releaseAmount)) * 100).toFixed(0)}%`,
                                `${currentLang === "en" ? item.expectedRevenueEn : item.expectedRevenueCn}`,
                              ][i]
                            }
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ))}
      </div>
    </div>
  );
};

export default MyProject;
