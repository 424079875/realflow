import {Popover, Transition} from "@headlessui/react";
import {Fragment} from "react";
import {HiOutlineGlobeAlt} from "react-icons/hi2";
import {useTranslation} from "react-i18next";
import {useAppSelector} from "@/store/hook";
import "dayjs/locale/zh-cn";
import "dayjs/locale/zh-HK";
import dayjs from "dayjs";
const languageList = [
  {
    label: "English",
    value: "en",
  },
  {
    label: "简体中文",
    value: "zh-CN",
  },
  {
    label: "繁体中文",
    value: "zh-HK",
  },
];
export default function LanguageButton() {
  const {i18n} = useTranslation();
  const isPc = useAppSelector((state) => state.common.isPc);
  const changeLanguate = (lang: string) => {
    // console.log(i18n);
    i18n.changeLanguage(lang);
    dayjs.locale("zh-cn");
    localStorage.setItem("lang", lang);
  };
  return (
    <div className="w-full max-w-fit h-6">
      <Popover className="relative">
        {() => (
          <>
            <Popover.Button className="outline-none">
              <div className="flex items-center justify-center font-bold text-sm md:hover:text-[#656DFD] lg:text-white">
                <HiOutlineGlobeAlt size={24} />
                {isPc && (
                  <div className=" ml-2">
                    {languageList.find((item) => item.value === i18n.language)?.label}
                  </div>
                )}
              </div>
            </Popover.Button>
            <Transition
              as={Fragment}
              enter="transition ease-out duration-200"
              enterFrom="opacity-0 translate-y-1"
              enterTo="opacity-100 translate-y-0"
              leave="transition ease-in duration-150"
              leaveFrom="opacity-100 translate-y-0"
              leaveTo="opacity-0 translate-y-1"
            >
              <Popover.Panel className="absolute left-1/2 z-10 mt-1 w-screen max-w-[100px] -translate-x-1/2 transform">
                <div className="relative grid gap-2 bg-global-bg border lg:grid-cols-1 p-2 rounded-lg">
                  {languageList.map((item) => (
                    <Popover.Button
                      className=" text-sm cursor-pointer rounded-md text-center p-1 py-1.5 md:hover:bg-hover-bg"
                      onClick={() => changeLanguate(item.value)}
                      key={item.value}
                    >
                      {item.label}
                    </Popover.Button>
                  ))}
                </div>
              </Popover.Panel>
            </Transition>
          </>
        )}
      </Popover>
    </div>
  );
}
