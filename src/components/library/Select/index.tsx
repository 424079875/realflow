import {Listbox, Transition} from "@headlessui/react";
import classNames from "classnames";
import {Fragment, useEffect, useState} from "react";
import {HiCheck, HiChevronDown} from "react-icons/hi2";
export interface ISelectItemProps {
  id: number | string;
  name: string;
  value: string;
  disable?: boolean;
}
interface ISelectProps {
  onChange?: (value: ISelectItemProps) => void;
  list: ISelectItemProps[];
  defaultSelect?: string;
  className?: string;
}
const Select = (props: ISelectProps) => {
  const {list, defaultSelect = "", className = "", onChange} = props;
  const [selected, setSelected] = useState<ISelectItemProps>({} as ISelectItemProps);
  useEffect(() => {
    if (defaultSelect) {
      const findItem = list.find((item) => item.value === defaultSelect);
      findItem && setSelected(findItem);
    }
  }, [defaultSelect, list]);
  const handleChange = (value: ISelectItemProps) => {
    setSelected(value);
    if (onChange) {
      onChange(value);
    }
  };
  return (
    <Listbox value={selected} onChange={handleChange}>
      {({open}) => (
        <div className={classNames("relative", open ? "h-64" : "")}>
          <Listbox.Button
            className={classNames(
              "relative w-full cursor-default rounded-md pb-1 pl-3 pr-10 text-left text-text-color font-normal shadow-sm ring-1 ring-inset ring-border-color focus:outline-none",
              className,
            )}
          >
            <span className="block truncate">{selected?.name || "Please select"}</span>
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
              <HiChevronDown className="h-5 w-5 text-navbarsIcon" aria-hidden="true" />
            </span>
          </Listbox.Button>
          <Transition
            show={open}
            as={Fragment}
            leave="transition ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Listbox.Options className="absolute z-10 mt-1 bg-global-bg max-h-52 w-full overflow-auto rounded-lg py-1 text-base shadow-lg focus:outline-none border">
              {list?.map((type) => (
                <Listbox.Option
                  key={type.id}
                  className={({active}) =>
                    classNames(
                      active ? " bg-hover-bg text-text-color" : "",
                      "relative cursor-pointer select-none py-2.5 pl-3 pr-9",
                    )
                  }
                  value={type}
                >
                  {({selected, active}) => (
                    <>
                      <span className=" text-sm font-medium block truncate">{type.name}</span>

                      {selected ? (
                        <span
                          className={classNames(
                            active ? "text-white" : " text-brandColor",
                            "absolute inset-y-0 right-0 flex items-center pr-4",
                          )}
                        >
                          <HiCheck className="h-5 w-5" aria-hidden="true" />
                        </span>
                      ) : null}
                    </>
                  )}
                </Listbox.Option>
              ))}
            </Listbox.Options>
          </Transition>
        </div>
      )}
    </Listbox>
  );
};

export default Select;
