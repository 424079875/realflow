import {useEffect, useState} from "react";
import "./style.css";
import Button from "../library/Button";
import {useAppSelector, useAppDispatch} from "@/store/hook";
import {follow, unfollow} from "@/api";
import useSignMessageHandler from "@/Hook/common/useSignMessageHandler";
import {useAccount} from "wagmi";
import {upDateFollowList} from "@/store/module/common";
import {FaCheck} from "react-icons/fa6";
import {useTranslation} from "react-i18next";
import {useConnectModal} from "@rainbow-me/rainbowkit";
export interface IJoinBtn {
  hash: string;
  avatar: string;
  className?: string;
}
const JoinBtn = (props: IJoinBtn) => {
  const {className, avatar, hash} = props;
  const {t} = useTranslation();
  const followList = useAppSelector((state) => state.common.followList);
  const {signData} = useSignMessageHandler();
  const [loading, setLoading] = useState(false);
  const [btnText, setBtnText] = useState("common.join");
  const dispatch = useAppDispatch();
  const {address, isConnected} = useAccount();
  const {openConnectModal} = useConnectModal();
  useEffect(() => {
    setBtnText(followList.some((item) => item.hash === hash) ? "common.joined" : "common.join");
  }, [followList, hash]);
  const handleClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    e.preventDefault();
    if (!isConnected) {
      openConnectModal && openConnectModal();
      return;
    }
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
          follow(data).then(async () => {
            await dispatch(upDateFollowList());
            // upDateFollowList();
            setLoading(false);
          });
        } else {
          unfollow(data).then(async () => {
            await dispatch(upDateFollowList());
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
    setBtnText(checkIfSpaceExists(hash) ? "common.leave" : "common.join");
  };
  const handleMouseLeave = () => {
    setBtnText(checkIfSpaceExists(hash) ? "common.joined" : "common.join");
  };
  // const upDateFollowList = () => {
  //   getFollowList({
  //     follower: address,
  //   }).then(async (res) => {
  //     if (res.data) {
  //       const promises = res.data.map(async (item: IFollowItem) => {
  //         const followDetail = await getGovernorOverviewByHash(item.space);

  //         const metadataInfo = await getMetadataInfo(followDetail[0].metadata);
  //         const result: IExplore = {
  //           ...followDetail[0],
  //           metadata: metadataInfo,
  //         };
  //         return result; // 返回结果而不是推入 _list
  //       });

  //       // 等待所有 promises 完成
  //       const results = await Promise.all(promises);
  //       dispatch(setFollowList(results)); // 使用结果数组进行 dispatch
  //     }
  //   });
  // };

  const checkIfSpaceExists = (hash: string): boolean => {
    return followList.some((item) => item.hash === hash);
  };

  return (
    <Button
      className={`!h-[30px] min-w-[75px] !px-2 flex float-none justify-center items-center border bg-transparent text-xs rounded-lg dark:border-[#E2E2E3] ${
        checkIfSpaceExists(hash)
          ? "!bg-primary-color border-none text-white md:hover:!bg-error"
          : ""
      } ${loading ? "md:hover:!bg-transparent md:hover:!text-text-color" : ""} ${className}`}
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
