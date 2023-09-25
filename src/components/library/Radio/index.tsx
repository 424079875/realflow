import {AnchorHTMLAttributes, useEffect, useState} from "react";
import {RadioGroup} from "@headlessui/react";
import ChainRadioItem from "./Item";

export interface IChainRadioItem {
  icon: string;
  label: string;
  value: string;
  disable?: boolean;
}
interface IChainRadio extends AnchorHTMLAttributes<HTMLDivElement> {
  list: IChainRadioItem[];
  defaultSelected?: string;
  changeRadio?: (value: IChainRadioItem) => void;
}
const Radio = (props: IChainRadio) => {
  const {list, defaultSelected, changeRadio} = props;
  const [selected, setSelected] = useState<IChainRadioItem>(list[0]);
  useEffect(() => {
    const item = list?.find((item) => item.value === defaultSelected);
    //console.log("selectItem", item);
    if (item) {
      setSelected(item);
    }
  }, [defaultSelected, list]);
  const handleChange = (value: IChainRadioItem) => {
    //console.log("radio", value);
    if (!value.disable) {
      setSelected(value);
      changeRadio && changeRadio(value);
    }
  };
  useEffect(() => {
    if (selected) {
      changeRadio && changeRadio(selected);
    }
  }, [selected, changeRadio]);
  return (
    <RadioGroup value={selected} onChange={handleChange}>
      <div className="flex flex-col gap-4">
        {list?.map((plan) => {
          const isSelect = plan.label === selected?.label;
          const borderStyle = isSelect ? "border-border-link" : "";
          const isDisable = plan.disable ? "cursor-not-allowed" : "cursor-pointer";
          const classStyle = ` ${borderStyle} ${isDisable}`;
          return (
            <RadioGroup.Option key={plan.label} value={plan} className="flex-1  ">
              <ChainRadioItem item={plan} className={classStyle} />
            </RadioGroup.Option>
          );
        })}
      </div>
    </RadioGroup>
  );
};
export default Radio;
