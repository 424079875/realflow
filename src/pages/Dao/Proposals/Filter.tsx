import {Popover, Transition} from "@headlessui/react";
import {Fragment, useEffect, useState} from "react";
import FilterItem, {IFilteItem} from "./FilterItem";
import {IStatus} from "@/type/proposals";
const statusList: IFilteItem[] = [
  {
    label: "dao.proposals.status.any",
    value: "",
  },
  {
    label: "explore.pending",
    value: "0",
  },
  {
    label: "explore.inProgress",
    value: "1",
  },
  {
    label: "explore.ongoing",
    value: "2",
  },
  {
    label: "explore.ended",
    value: "3",
  },
];

interface IFilter {
  status: IStatus;
  changeStatua: (status: IStatus) => void;
}
export default function Filter({status, changeStatua}: IFilter) {
  const [currentStatus, setCurrentStatus] = useState<IFilteItem>(statusList[0]);
  useEffect(() => {
    console.log("Filter", status);

    const item = statusList.find((item) => item.value === status);
    setCurrentStatus(item || statusList[0]);
  }, [status]);
  const changeStatus = (item: IFilteItem) => {
    setCurrentStatus(item);
    changeStatua(item.value!);
  };
  return (
    <div className="w-full max-w-full">
      <Popover className="relative">
        {() => (
          <>
            <Popover.Button className="outline-none w-full bg-white rounded-md">
              <div className="w-full  flex items-center text-sm justify-between px-4 py-1.5">
                <FilterItem label={currentStatus.label} showDown />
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
              <Popover.Panel className="absolute left-1/2 z-[30] mt-1 w-screen max-w-[120px] -translate-x-1/2 transform">
                <div className="relative grid gap-2 bg-global-bg border lg:grid-cols-1 p-2 rounded-lg">
                  {statusList.map((item) => (
                    <Popover.Button
                      className=" text-sm cursor-pointer rounded-md text-center p-1.5 md:hover:bg-hover-bg"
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
