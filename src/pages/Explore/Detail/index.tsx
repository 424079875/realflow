// import DaoCard from "@/components/DaoCard";
import {useEffect, useState} from "react";
import {formatUnits, parseUnits} from "viem";

import {useTranslation} from "react-i18next";
import {CiGlobe} from "react-icons/ci";
import {InputNumber, InputNumberProps, Progress} from "antd";
import FormButton from "@/pages/Create/components/Form/FormButton";
import useInvestDetail from "../hook/useInvestDetail";
import dayjs from "dayjs";
import Countdown from "../components/Countdown";
import {useAccount, useNetwork, useSwitchNetwork} from "wagmi";
import {useConnectModal} from "@rainbow-me/rainbowkit";
import {chainInfo} from "@/utils/constants/global";
import useBuyInPresale from "../hook/useBuyInPresale";

const InvestDetail = () => {
  const {t, i18n} = useTranslation();
  const {chain} = useNetwork();
  const {isConnected} = useAccount();
  const {openConnectModal} = useConnectModal();
  const {switchNetwork} = useSwitchNetwork();
  const envChainId = chainInfo.chainId;
  const {detail} = useInvestDetail();
  const [timeLeft, setTimeLeft] = useState(0);
  const [payAmount, setPayAmount] = useState(0);
  const [statuStr, setStatuStr] = useState("");
  const [showPay, setShowPay] = useState(false);
  const {isPaying, buyInPresale} = useBuyInPresale();
  const currentLang = i18n.language; // 返回如 "en", "zh-CN"
  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const start = parseInt(detail?.releaseStartTime || "0") * 1000; // 开始时间（毫秒）
      const end = parseInt(detail?.releaseEndTime || "0") * 1000; // 结束时间（毫秒）
      if (now < start) {
        // 距离开始
        setTimeLeft(start - now);
        setStatuStr("explore.detail.text_13");
        setShowPay(false);
      } else if (now >= start && now < end) {
        // 距离结束
        setTimeLeft(end - now);
        setShowPay(releasePercentage() < 100);
        setStatuStr("explore.detail.text_14");
      } else {
        // 已结束
        setTimeLeft(0);
        setShowPay(false);
        setStatuStr("explore.detail.text_15");
      }
    };

    updateCountdown(); // 立即更新一次
    const timer = setInterval(updateCountdown, 1000); // 每秒更新一次

    return () => clearInterval(timer); // 清除定时器
  }, [detail?.releaseStartTime, detail?.releaseEndTime]);

  const releasePercentage = () => {
    const releaseAmount = parseInt(detail?.releaseAmount || "0");
    const currentReleaseAmount = parseInt(detail?.currentReleaseAmount || "0");

    if (releaseAmount === 0) return 0; // 避免除以 0 的情况

    return parseInt(
      ((1 - (releaseAmount - currentReleaseAmount) / releaseAmount) * 100).toFixed(2),
    ); // 保留两位小数
  };

  const onChange: InputNumberProps["onChange"] = (value: any) => {
    setPayAmount(value);
  };

  const buy = () => {
    if (!isConnected) {
      openConnectModal && openConnectModal();
      return;
    }
    if (chain?.id !== envChainId) {
      return switchNetwork && switchNetwork(envChainId);
    }
    const amount = parseUnits(payAmount.toString(), detail?.releaseToken.decimals || 18).toString();
    buyInPresale(detail!.tokenAddress, detail!.releaseToken.address, amount);
  };

  return (
    <div className="w-full min-h-[calc(100vh-270px)] lg:min-h-[calc(100vh-174px)] max-lg:bg-[#F6F6F6]">
      <div className="sm:max-w-screen-sm md:max-w-screen-xl rounded-lg w-full sm:mx-auto px-3 lg:px-6 py-4 lg:my-7 shadow-[0px_4px_13.5px_-3px_rgba(141,141,141,0.25)]">
        <div className="text-sm mb-4 max-lg:hidden">{t("explore.detail.text_1")}</div>
        <div className="lg:flex grid gap-4 grid-cols-1">
          <div className="flex-1 p-[18px] lg:p-4 rounded-2xl lg:rounded-lg max-lg:border bg-white lg:bg-[#FAFAFA] max-lg:order-2">
            <div className="flex items-center mb-5">
              <img
                className="w-11 h-11 rounded-full bg-[#D9D9D9]"
                src={detail?.projectLogo}
                alt=""
              />
              <div className="text-sm mx-3 flex-1">{detail?.projectSymbol}</div>
              <a href="/">
                <CiGlobe size="20" />
              </a>
            </div>
            <div className="text-sm font-semibold mb-5">{t("explore.detail.text_2")}</div>
            <div className="grid grid-cols-1 lg:grid-cols-2 text-xs mb-4">
              <div className="flex mb-4">
                <div className="min-w-[94px] pr-4 text-[#717171]">{t("explore.detail.text_3")}</div>
                <div className="text-black font-semibold">
                  {formatUnits(BigInt(detail?.releasePrice || 0), 18).toString()}{" "}
                  {detail?.releaseToken.symbol}
                </div>
              </div>
              <div className="flex mb-4">
                <div className="min-w-[94px] pr-4 text-[#717171]">{t("explore.detail.text_4")}</div>
                <div className="text-black font-semibold">
                  {formatUnits(
                    BigInt(detail?.releaseMinAmount || 0),
                    detail?.releaseToken.decimals ?? 18,
                  ).toString()}
                  ~
                  {formatUnits(
                    BigInt(detail?.releaseMaxAmount || 0),
                    detail?.releaseToken.decimals ?? 18,
                  ).toString()}{" "}
                  {detail?.releaseToken.symbol}
                </div>
              </div>
              <div className="flex mb-4">
                <div className="min-w-[94px] pr-4 text-[#717171]">{t("explore.detail.text_5")}</div>
                <div className="text-black font-semibold">
                  {formatUnits(BigInt(detail?.releaseCount || 0), 18).toString()}{" "}
                  {detail?.projectSymbol}
                </div>
              </div>
              <div className="flex mb-4">
                <div className="min-w-[94px] pr-4 text-[#717171]">{t("explore.detail.text_6")}</div>
                <div className="text-black font-semibold">
                  {dayjs(parseInt(detail?.projectStartTime || "0") * 1000).format(
                    "YYYY-MM-DD HH:mm",
                  )}{" "}
                  -{" "}
                  {dayjs(parseInt(detail?.projectEndTime || "0") * 1000).format("YYYY-MM-DD HH:mm")}
                </div>
              </div>
              <div className="flex mb-4">
                <div className="min-w-[94px] pr-4 text-[#717171]">{t("explore.detail.text_7")}</div>
                <div className="text-black font-semibold">
                  {formatUnits(
                    BigInt(detail?.releaseAmount || 0),
                    detail?.releaseToken.decimals ?? 18,
                  ).toString()}{" "}
                  {detail?.releaseToken.symbol}
                </div>
              </div>
              <div className="flex mb-4">
                <div className="min-w-[94px] pr-4 text-[#717171]">{t("explore.detail.text_8")}</div>
                <div className="text-black font-semibold">
                  {currentLang == "en" ? detail?.expectedRevenueEn : detail?.expectedRevenueCn}
                </div>
              </div>
            </div>

            <div className="text-sm font-semibold mb-4">{t("explore.detail.text_9")}</div>
            <div className="text-[#303132] text-xs">
              {currentLang == "en" ? detail?.descriptionEn : detail?.descriptionCn}
            </div>
          </div>

          <div className="lg:w-[426px] p-[18px]  lg:p-8 pb-5 flex flex-col max-lg:border rounded-2xl lg:rounded-lg bg-white lg:bg-[#FAFAFA]">
            <div className="text-sm font-semibold mb-6">
              {currentLang == "en" ? detail?.projectEnglishName : detail?.projectChineseName}
            </div>
            <div className="mb-3">
              <span className="text-xl font-semibold">{detail?.supportAddress}</span>
              <span className="text-xs">{t("explore.detail.text_17")}</span>
            </div>
            <div className="mb-1">
              <span className="text-xl font-semibold">
                {formatUnits(
                  BigInt(detail?.currentReleaseAmount || 0),
                  detail?.releaseToken.decimals ?? 18,
                ).toString()}
              </span>
              <span className="text-xs">
                /
                {formatUnits(
                  BigInt(detail?.releaseAmount || 0),
                  detail?.releaseToken.decimals ?? 18,
                ).toString()}{" "}
                {detail?.releaseToken.symbol}
              </span>
            </div>
            <Progress
              className="mb-4"
              size="small"
              percent={releasePercentage()}
              showInfo={false}
            />
            <div className="text-xs text-black mb-5">
              {t("explore.detail.text_10")}：
              {dayjs(parseInt(detail?.releaseStartTime || "0") * 1000).format("YYYY-MM-DD HH:mm")}
            </div>
            <div className="text-xs text-black mb-6">
              {t("explore.detail.text_11")}：
              {dayjs(parseInt(detail?.releaseEndTime || "0") * 1000).format("YYYY-MM-DD HH:mm")}
            </div>
            <div className="text-xs text-[#0325FF] mb-2">
              {t(statuStr)} <Countdown time={timeLeft} />
            </div>
            {showPay && (
              <>
                <div className="flex items-center mb-7">
                  <div className="text-xs text-black whitespace-nowrap">
                    {t("explore.detail.text_12")}：
                  </div>
                  {/* <Input className="w-full !h-9" placeholder="1-200 USDT" /> */}
                  <InputNumber
                    className="w-full !h-9"
                    min={formatUnits(
                      BigInt(detail?.releaseMinAmount || 0),
                      detail?.releaseToken.decimals ?? 18,
                    )}
                    max={formatUnits(
                      BigInt(detail?.releaseMaxAmount || 0),
                      detail?.releaseToken.decimals ?? 18,
                    )}
                    onChange={onChange}
                    placeholder={`${formatUnits(BigInt(detail?.releaseMinAmount || 0), detail?.releaseToken.decimals ?? 18)} - ${formatUnits(BigInt(detail?.releaseMaxAmount || 0), detail?.releaseToken.decimals ?? 18)} ${detail?.releaseToken.symbol}`}
                  />
                </div>
                <FormButton
                  handleNext={buy}
                  loading={isPaying}
                  nextText="explore.detail.text_16"
                  isNext={payAmount > 0}
                  disabled={isPaying}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestDetail;
