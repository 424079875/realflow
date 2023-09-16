import CountStatistics from "@/components/CountStatistics";
import {BsDiscord, BsTelegram, BsTwitter} from "react-icons/bs";
import {HiOutlineGlobeAlt} from "react-icons/hi";
interface IDaoInfo {
  name: string;
  proposals: number;
  votes: string;
  website?: string;
  twitter?: string;
  discord?: string;
  telegram?: string;
}
const DaoInfo = (props: IDaoInfo) => {
  const {name, proposals, votes, website, telegram, twitter, discord} = props;
  return (
    <div className=" px-6">
      <h1 className="text-3xl">{name}</h1>
      <CountStatistics className=" text-sm pt-2" proposals={proposals} votes={votes} />
      <div className="flex items-center gap-3 py-4">
        {website && (
          <a href={website} target="_bank" className="text-media-color">
            <HiOutlineGlobeAlt size={24} />
          </a>
        )}
        {twitter && (
          <a href={twitter} target="_bank" className="text-media-color">
            <BsTwitter size={24} />
          </a>
        )}
        {discord && (
          <a href={discord} target="_bank" className="text-media-color">
            <BsDiscord size={24} />
          </a>
        )}
        {telegram && (
          <a href={telegram} target="_bank" className="text-media-color">
            <BsTelegram size={24} />
          </a>
        )}
      </div>
    </div>
  );
};

export default DaoInfo;
