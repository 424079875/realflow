import {Popover, Transition} from "@headlessui/react";
import {Fragment} from "react";
import {HiOutlineGlobeAlt} from "react-icons/hi2";
import {useTranslation} from "react-i18next";
const languageList = [
  {
    label: "English",
    value: "en",
  },
  {
    label: "简体中文",
    value: "zh-CN",
  },
];
export default function LanguageButton() {
  const {i18n} = useTranslation();
  const changeLanguate = (lang: string) => {
    //console.log(i18n);
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  };
  return (
    <div className="w-full max-w-fit">
      <Popover className="relative">
        {() => (
          <>
            <Popover.Button className="outline-none">
              <div className="flex items-center justify-center w-[36px] h-[36px] border rounded-lg md:hover:bg-primary-color md:hover:text-white dark:border-white/20">
                <HiOutlineGlobeAlt size={14} />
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
