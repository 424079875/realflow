import {IChainRadioItem} from "./index";
interface IChainRadioItemProps {
  item: IChainRadioItem;
  className: string;
}
const ChainRadioItem = ({item, className = ""}: IChainRadioItemProps) => {
  return (
    <div
      className={`flex items-center rounded-lg border px-4 py-3 text-text-color cursor-pointer gap-4 ${className}`}
    >
      <img className=" w-8 h-8 object-cover" src={item.icon} width={24} height={24} alt="cover" />
      <span>{item.label}</span>
    </div>
  );
};

export default ChainRadioItem;
