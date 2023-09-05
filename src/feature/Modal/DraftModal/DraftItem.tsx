import {HiOutlineTrash} from "react-icons/hi";
import {Link} from "react-router-dom";

interface IDraftItem {
  title: string;
  draftId: string;
  daoAddress: string;
}
const DraftItem = (props: IDraftItem) => {
  const {title, daoAddress, draftId} = props;
  return (
    <div className="flex items-center justify-between">
      <Link to={`/${daoAddress}/create/${draftId}`} className="flex items-center">
        {title}
        <span className="text-secourd-text-color">#{draftId}</span>
      </Link>
      <span className="flex items-center">
        <HiOutlineTrash size={20} />
      </span>
    </div>
  );
};

export default DraftItem;
