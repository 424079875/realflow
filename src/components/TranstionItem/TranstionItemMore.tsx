import {IContractCall} from "@/type/store/proposals/proposalsCreat";
import classNames from "classnames";

const TranstionItemMore = ({showMore, infoTemp}: {showMore: boolean; infoTemp: IContractCall}) => {
  console.log(infoTemp);
  return (
    <div
      className={classNames(
        "grid overflow-hidden transition-[grid]",
        showMore ? "grid-rows-1" : "grid-rows-none",
      )}
    >
      <div
        className={classNames(
          "transition-all overflow-auto",
          showMore ? " max-h-[500px] border-t" : "max-h-0",
        )}
      >
        <div className="px-6 py-3">
          <span className=" text-text-color">{infoTemp.functionName}</span>
          <ul className="pt-2">
            {infoTemp.inputValues.map((i) => {
              return (
                <li className="pb-1 text-sm" key={i.label + i.value}>
                  {i.label + ": " + i.value}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TranstionItemMore;
