import {IContractCall, IValueInput} from "@/type/store/proposals/proposalsCreat";
import classNames from "classnames";

const TranstionItemMore = ({showMore, infoTemp}: {showMore: boolean; infoTemp: IContractCall}) => {
  return (
    <div
      className={classNames(
        "grid overflow-hidden transition-[grid]",
        showMore ? "grid-rows-1" : "grid-rows-none",
      )}
    >
      <div
        className={classNames(
          "transition-all overflow-hidden",
          showMore ? " max-h-[500px] border-t" : "max-h-0",
        )}
      >
        <div className="px-6 py-3">
          <span className=" text-text-color">{infoTemp.functionName}</span>
          <ul className="pt-2">
            {infoTemp.inputValues.map((i) => {
              if (!Array.isArray(i.value)) {
                return (
                  <li className="pb-1 text-sm" key={i.label + i.value}>
                    {i.label + ":" + i.value}
                  </li>
                );
              } else {
                return (i.value as IValueInput[]).map((ii) => {
                  return (
                    <li className="pb-1 text-sm" key={ii.label + ii.value}>
                      {ii.label + ":" + ii.value}
                    </li>
                  );
                });
              }
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TranstionItemMore;
