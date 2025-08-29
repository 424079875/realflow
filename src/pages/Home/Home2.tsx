// import useTheme from "@/Hook/common/useTheme";
import {useAppSelector} from "@/store/hook";
import {
  HomeBg,
  HomeBgMp4,
  HomeIntroduction,
  HomeUser1,
  HomeUser2,
  HomeUser3,
  HomeCo1,
  HomeCo2,
  HomeCo3,
  HomeCo4,
  HomeChoose1,
  HomeChoose2,
  HomeChoose3,
} from "@/utils/constants/assets";
import {useEffect, useRef, useState} from "react";
import {useTranslation} from "react-i18next";
import {LuArrowUpRight} from "react-icons/lu";
import {Link} from "react-router-dom";
import TypewriterBanner from "./components/TypewriterBanner";
const Home2 = () => {
  const {t} = useTranslation();
  // const {theme} = useTheme();
  const isPc = useAppSelector((state) => state.common.isPc);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // const handleLoadedData = () => {
    //   setShowLoading(false);
    // };

    const handleCanPlay = () => {
      setIsLoaded(true);
      video.play().catch((error) => {
        console.log("自动播放被阻止:", error);
      });
    };

    // 事件监听
    // video.addEventListener('loadeddata', handleLoadedData);
    video.addEventListener("canplaythrough", handleCanPlay);

    // 清理函数
    return () => {
      // video.removeEventListener('loadeddata', handleLoadedData);
      video.removeEventListener("canplaythrough", handleCanPlay);
    };
  }, []);

  return (
    <div className="w-full relative m-auto">
      <div className="relative bg-black">
        <video
          autoPlay
          muted
          loop
          ref={videoRef}
          style={{
            opacity: isLoaded ? 1 : 0,
            transition: "opacity 2s ease-in-out",
          }}
          className=" w-full lg:h-[calc(100vh-66px)] max-lg:h-[calc(100vh-54px)] object-cover"
          src={HomeBgMp4}
        ></video>

        <div className=" absolute w-full h-full z-10 top-0 left-0 flex flex-col items-center justify-center">
          <div className="lg:w-[1200px] w-full h-full flex flex-col lg:pl-20 max-lg:px-9">
            <TypewriterBanner></TypewriterBanner>
            {/* <div className="flex items-center flex-1 h-full pt-9 text-white lg:text-[60px] max-lg:text-[40px] font-normal leading-tight">
              {t("home.text_1")}
              <br/>
              {t("home.text_2")} 
              <span className="text-blue">RealFlow</span>
            </div> */}
            <div className="flex mb-12 w-full">
              <Link
                to="/create"
                className="bg-white rounded-xl flex items-center flex-1 max-w-[224px] h-16 px-3 font-bold mr-10"
              >
                <span className="flex-1 text-center ">{t("home.text_3")}</span>
                <LuArrowUpRight size={20} />
              </Link>
              <Link
                to="/explore"
                className="bg-white rounded-xl flex flex-1 items-center max-w-[224px] h-16 px-3 font-bold"
              >
                <span className="flex-1 text-center ">{t("home.text_4")}</span>
                <LuArrowUpRight size={20} />
              </Link>
            </div>
            <div className="flex flex-col items-center mb-3">
              <div className=" w-[1px] h-20 bg-white rounded-sm"></div>
              <div className="w-2 h-2 rounded-full bg-white -mt-1"></div>
              <div className="text-lg text-white font-bold mt-6">SCROLL DOWN</div>
            </div>
          </div>
        </div>
      </div>

      <div className=" lg:w-[1200px] m-auto">
        <div className="flex lg:my-12 max-lg:my-9 max-lg:px-[14px]">
          <div className="flex-1 pt-3 lg:mr-16 flex flex-col justify-between">
            <div className="max-lg:text-center">
              <div className="text-[34px] max-lg:text-2xl mb-6 text-[#192D50]">
                {t("home.text_5")}
              </div>
              <div className="text-lg max-lg:text-xs text-[#2A3D5D]">{t("home.text_6")}</div>
            </div>
            {!isPc && <img src={HomeIntroduction} className="my-5" alt="" />}
            <div className="flex">
              <div className="lg:mr-[200px] max-lg:flex-1">
                <div className="text-[#1F5A9C] text-5xl mb-3">10+</div>
                <div className="text-[#1F5A9C] opacity-50">{t("home.text_7")}</div>
              </div>
              <div className="max-lg:flex-1">
                <div className="text-[#1F5A9C] text-5xl mb-3">30+</div>
                <div className="text-[#1F5A9C] opacity-50">{t("home.text_8")}</div>
              </div>
            </div>
          </div>
          {isPc && <img src={HomeIntroduction} width={288} alt="" />}
        </div>

        <div className="max-lg:px-[14px] max-lg:bg-[radial-gradient(100%_38%_at_50%_40%,rgba(4,13,193,0.3)_0%,rgba(255,255,255,0)_100%)] lg:bg-[radial-gradient(40%_38%_at_50%_50%,rgba(4,13,193,0.1)_0%,rgba(255,255,255,0)_100%)]">
          <div className="lg:pt-24 pb-20 max-lg:pb-12">
            <div className="text-[34px] max-lg:text-2xl lg:mb-12 max-lg:mb-7 text-[#192D50] text-center">
              {t("home.text_9")}
            </div>
            <div className="flex justify-between max-lg:flex-col">
              <div className="w-[372px] h-[208px] max-lg:h-[160px] max-lg:mb-7 bg-white rounded-md max-lg:w-full transition-shadow shadow-[0px_3px_3.6px_0px_rgba(164,164,164,0.25)] hover:shadow-[0px_6px_6px_0px_rgba(164,164,164,0.25)]">
                <div className="w-full h-[72px] relative">
                  <img src={HomeUser1} alt="" />
                  <div className="absolute top-0 left-9 leading-[72px] text-white text-2xl">
                    {t("home.text_10")}
                  </div>
                </div>
                <div className="pt-10 px-9 text-[#1F5A9C] opacity-70 max-lg:px-6 max-lg:pt-6">
                  {t("home.text_11")}
                </div>
              </div>

              <div className="w-[372px] h-[208px] max-lg:h-[160px] max-lg:mb-7 bg-white rounded-md max-lg:w-full transition-shadow shadow-[0px_3px_3.6px_0px_rgba(164,164,164,0.25)] hover:shadow-[0px_6px_6px_0px_rgba(164,164,164,0.25)]">
                <div className="w-full h-[72px] relative">
                  <img src={HomeUser2} alt="" />
                  <div className="absolute top-0 left-9 leading-[72px] text-white text-2xl">
                    {t("home.text_12")}
                  </div>
                </div>
                <div className="pt-10 px-9 max-lg:px-6 max-lg:pt-6 text-[#1F5A9C] opacity-70">
                  {t("home.text_13")}
                </div>
              </div>

              <div className="w-[372px] h-[208px] max-lg:h-[160px] bg-white rounded-md max-lg:w-full transition-shadow shadow-[0px_3px_3.6px_0px_rgba(164,164,164,0.25)] hover:shadow-[0px_6px_6px_0px_rgba(164,164,164,0.25)]">
                <div className="w-full h-[72px] relative">
                  <img src={HomeUser3} alt="" />
                  <div className="absolute top-0 left-9 leading-[72px] text-white text-2xl">
                    {t("home.text_14")}
                  </div>
                </div>
                <div className="pt-10 px-9 text-[#1F5A9C] opacity-70 max-lg:px-6 max-lg:pt-6">
                  {t("home.text_15")}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:pt-6 pb-14">
            <div className="text-[34px] max-lg:text-2xl mb-9 text-[#192D50] text-center">
              {t("home.text_16")}
            </div>
            <div className="grid lg:gap-9 gap-2 w-full lg:grid-cols-4 grid-cols-2">
              <div className="w-full lg:h-[300px] h-[211px] bg-white rounded-2xl m-auto p-5 pb-0 text-center flex flex-col shadow-[0px_3px_3.6px_0px_rgba(164,164,164,0.25)]">
                <img className="m-auto" src={HomeCo1} width={80} alt="" />
                <div className="lg:py-8 pt-4 text-[#1F5A9C] lg:text-2xl text-xl">
                  {t("home.text_17")}
                </div>
                <div className="text-[#1F5A9CB2] lg:text-base text-xs opacity-70 flex-1 flex justify-center items-center">
                  {t("home.text_18")}
                </div>
              </div>

              <div className="w-full lg:h-[300px] h-[211px] bg-white rounded-2xl m-auto p-5 pb-0 text-center flex flex-col shadow-[0px_3px_3.6px_0px_rgba(164,164,164,0.25)]">
                <img className="m-auto" src={HomeCo2} width={80} alt="" />
                <div className="lg:py-8 pt-4 text-[#1F5A9C] lg:text-2xl text-xl">
                  {t("home.text_19")}
                </div>
                <div className="text-[#1F5A9CB2] lg:text-base text-xs opacity-70 flex-1 flex items-center">
                  {t("home.text_20")}
                </div>
              </div>
              <div className="w-full lg:h-[300px] h-[211px] bg-white rounded-2xl m-auto p-5 pb-0 text-center flex flex-col shadow-[0px_3px_3.6px_0px_rgba(164,164,164,0.25)]">
                <img className="m-auto" src={HomeCo3} width={80} alt="" />
                <div className="lg:py-8 pt-4 text-[#1F5A9C] lg:text-2xl text-xl">
                  {t("home.text_21")}
                </div>
                <div className="text-[#1F5A9CB2] lg:text-base text-xs opacity-70 flex-1 flex items-center">
                  {t("home.text_22")}
                </div>
              </div>
              <div className="w-full lg:h-[300px] h-[211px] bg-white rounded-2xl m-auto p-5 pb-0 text-center flex flex-col shadow-[0px_3px_3.6px_0px_rgba(164,164,164,0.25)]">
                <img className="m-auto" src={HomeCo4} width={80} alt="" />
                <div className="lg:py-8 pt-4 text-[#1F5A9C] lg:text-2xl text-xl">
                  {t("home.text_23")}
                </div>
                <div className="text-[#1F5A9CB2] lg:text-base text-xs opacity-70 flex-1 flex items-center">
                  {t("home.text_24")}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 pb-16 max-lg:px-[14px] max-lg:bg-[radial-gradient(80%_40%_at_0%_60%,rgba(4,13,193,0.3)_0%,rgba(255,255,255,0)_100%)]">
          <div className="text-[34px] max-lg:text-2xl mb-8 lg:mb-10 text-[#192D50] text-center">
            {t("home.text_25")}
          </div>
          <div className="grid gap-3 lg:gap-9 w-full lg:grid-cols-3 grid-cols-1">
            <div className="w-full h-[300px] bg-[#fefefe] border rounded-2xl m-auto px-12 pt-12">
              <img src={HomeChoose1} width={100} alt="" />
              <div className="py-5 text-[#1F5A9C] text-2xl">{t("home.text_26")}</div>
              <div className="text-[#1F5A9CB2] text-base opacity-70">{t("home.text_27")}</div>
            </div>

            <div className="w-full h-[300px] bg-[#fefefe] border rounded-2xl m-auto px-12 pt-12">
              <img src={HomeChoose2} width={100} alt="" />
              <div className="py-5 text-[#1F5A9C] text-2xl">{t("home.text_28")}</div>
              <div className="text-[#1F5A9CB2] text-base opacity-70">{t("home.text_29")}</div>
            </div>

            <div className="w-full h-[300px] bg-[#fefefe] border rounded-2xl m-auto px-12 pt-12">
              <img src={HomeChoose3} width={100} alt="" />
              <div className="py-5 text-[#1F5A9C] text-2xl">{t("home.text_30")}</div>
              <div className="text-[#1F5A9CB2] text-base opacity-70">{t("home.text_31")}</div>
            </div>
          </div>
        </div>

        <Link
          to="/create"
          className="mb-16 lg:mb-24 rounded-xl max-w-[228px] m-auto flex items-center px-5 h-11 font-bold bg-gradient-to-r from-[#040CAF] to-[#6A71FF]"
        >
          <span className="flex-1 text-center text-white ">{t("home.text_32")}</span>
          <LuArrowUpRight size={20} className=" text-white" />
        </Link>
      </div>
    </div>
  );
};

export default Home2;
