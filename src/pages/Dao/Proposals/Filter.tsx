import {Popover, Transition} from "@headlessui/react";
import {Fragment, useState} from "react";
import FilterItem, {IFilteItem} from "./FilterItem";
const languageList: IFilteItem[] = [
  {
    label: "dao.proposals.status.any",
    value: "any",
  },
  {
    label: "dao.proposals.status.pending",
    value: "pending",
  },
  {
    label: "dao.proposals.status.active",
    value: "active",
  },
  {
    label: "dao.proposals.status.close",
    value: "close",
  },
];

export default function Filter() {
  const [currentStatus, setCurrentStatus] = useState<IFilteItem>({label: "Any", value: "any"});
  const changeStatus = (item: IFilteItem) => {
    setCurrentStatus(item);
  };
  return (
    <div className="w-full max-w-fit">
      <Popover className="relative">
        {() => (
          <>
            <Popover.Button className="outline-none">
              <div className="flex items-center justify-center border rounded-full px-4 py-1.5">
                <FilterItem label={currentStatus.label} value={currentStatus.value} />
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
              <Popover.Panel className="absolute left-1/2 z-[30] mt-1 w-screen max-w-[100px] -translate-x-1/2 transform">
                <div className="relative grid gap-2 bg-global-bg border lg:grid-cols-1 p-2 rounded-lg">
                  {languageList.map((item) => (
                    <Popover.Button
                      className=" text-sm cursor-pointer rounded-md text-center p-1.5 hover:bg-hover-bg"
                      onClick={() => changeStatus(item)}
                      key={item.value}
                    >
                      <FilterItem {...item} />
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
