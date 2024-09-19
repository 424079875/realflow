import {useEffect, useState} from "react";
import "./style.css";
import Button from "../library/Button";
import {useAppSelector, useAppDispatch} from "@/store/hook";
import {follow, getFollowList, unfollow} from "@/api";
import useSignMessageHandler from "@/Hook/common/useSignMessageHandler";
import {useAccount} from "wagmi";
import {IFollowItem, setFollowList} from "@/store/module/common";
import {FaCheck} from "react-icons/fa6";
import {useTranslation} from "react-i18next";
import {getGovernorOverviewByHash} from "@/graph";
import getMetadataInfo from "@/utils/getMetadataInfo";
import {IExplore} from "@/type/explore";
export interface IJoinBtn {
  id: string;
  hash: string;
  avatar: string;
}
const JoinBtn = (props: IJoinBtn) => {
  const {id, avatar, hash} = props;
  const {t} = useTranslation();
  const followList = useAppSelector((state) => state.common.followList);
  const {signData} = useSignMessageHandler();
  const [loading, setLoading] = useState(false);
  const [btnText, setBtnText] = useState("common.join");
  const {address} = useAccount();
  const dispatch = useAppDispatch();
  useEffect(() => {
    setBtnText(followList.some((item) => item.id === id) ? "common.joined" : "common.join");
  }, [followList, id]);
  const handleClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    e.preventDefault();
    setLoading(true);
    try {
      const sig = await signData();
      if (sig) {
        const data = {
          sig: sig,
          space: hash,
          follower: address,
          iconUrl: avatar,
        };
        if (!followList.some((item) => item.hash === hash)) {
          follow(data).then(() => {
            upDateFollowList();
            setLoading(false);
          });
        } else {
          unfollow(data).then(() => {
            upDateFollowList();
            setLoading(false);
          });
        }
      } else {
        setLoading(false);
      }
    } catch {
      setLoading(false);
    }
  };
  const handleMouseEnter = () => {
    setBtnText(checkIfSpaceExists(id) ? "common.leave" : "common.join");
  };
  const handleMouseLeave = () => {
    setBtnText(checkIfSpaceExists(id) ? "common.joined" : "common.join");
  };
  const upDateFollowList = () => {
    getFollowList({
      follower: address,
    }).then((res) => {
      if (res.data) {
        const list: IExplore[] = [];
        res.data.map(async (item: IFollowItem) => {
          const followDetail = await getGovernorOverviewByHash(item.space);
          const metadataInfo = await getMetadataInfo(followDetail.metadata);
          const result = {
            ...followDetail,
            metadata: metadataInfo,
          } as IExplore;
          list.push(result);
        });
        dispatch(setFollowList(list));
      }
    });
  };

  const checkIfSpaceExists = (id: string): boolean => {
    return followList.some((item) => item.id === id);
  };

  return (
    <Button
      className={`!h-[30px] min-w-[75px] !px-2 flex float-none justify-center items-center border bg-transparent text-xs ${
        checkIfSpaceExists(id) ? "!bg-primary-color text-white hover:!bg-error" : ""
      } ${loading ? "hover:!bg-transparent hover:!text-text-color" : ""}`}
      loading={loading}
      disabled={loading}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {btnText == "common.joined" && <FaCheck size={12} className="mr-1" />}
      <span>{t(btnText)}</span>
    </Button>
  );
};

export default JoinBtn;
