import {useEffect, useMemo, useState} from "react";
import {Outlet, useLocation, useParams} from "react-router-dom";
import Header from "./Header";
import Aside from "./Aside";
import {useMediaQuery} from "usehooks-ts";
import classNames from "classnames";
import "./style.css";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {IFollowItem, setAside, setFollowList} from "@/store/module/common";
import {useAccount} from "wagmi";
import useSignMessageHandler from "@/Hook/common/useSignMessageHandler";
import {getFollowList} from "@/api";
import {IExplore} from "@/type/explore";
import {getGovernorOverviewByHash} from "@/graph";
import getMetadataInfo from "@/utils/getMetadataInfo";
const Layout = () => {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const params = useParams();
  const showAside = useAppSelector((state) => state.common.showAside);
  // const [showAside, setShowAside] = useState<boolean>(true);
  const [showHeader, setShowHeader] = useState<boolean>(true);
  const isPc = useMediaQuery("(min-width: 1012px)");
  const {address} = useAccount();
  const {getSignature} = useSignMessageHandler();
  useEffect(() => {
    dispatch(setAside(isPc));
  }, [isPc, dispatch]);
  useEffect(() => {
    //console.log("location", location);
    //console.log("params", params);
    window.scrollTo(0, 0);
    if (params.id && params.draftsId) {
      setShowHeader(false);
    } else {
      setShowHeader(true);
    }
  }, [location, params]);

  useEffect(() => {
    if (address) {
      getFollowList({
        follower: address,
      }).then(async (res) => {
        if (res.data) {
          const promises = res.data.map(async (item: IFollowItem) => {
            const followDetail = await getGovernorOverviewByHash(item.space);
            console.log("followDetail", followDetail);

            const metadataInfo = await getMetadataInfo(followDetail[0].metadata);
            const result: IExplore = {
              ...followDetail[0],
              metadata: metadataInfo,
            };
            console.log("result", result);
            return result; // 返回结果而不是推入 _list
          });

          // 等待所有 promises 完成
          const results = await Promise.all(promises);
          dispatch(setFollowList(results)); // 使用结果数组进行 dispatch
        }
      });
    } else {
      dispatch(setFollowList([]));
    }
  }, [address, getSignature, dispatch]);

  const changeAside = () => {
    dispatch(setAside(!showAside));
  };

  const asidePadding = useMemo(() => {
    if (isPc || showAside) return true;
    return false;
  }, [isPc, showAside]);

  const showMask = useMemo(() => {
    if (!isPc && showAside) return true;
    return false;
  }, [isPc, showAside]);
  return (
    <div className="w-full min-h-screen flex font">
      <Aside showAside={showAside} />
      <section
        className={classNames(
          "flex-1 padding_transtion overflow-hidden",
          asidePadding ? "pl-[72px]" : "",
        )}
      >
        {showHeader && (
          <Header showAside={showAside} asidePadding={asidePadding} changeAside={changeAside} />
        )}
        <div
          className={classNames("h-full overflow-hidden bg-global-bg", showHeader && "pt-[60px]")}
        >
          <Outlet />
        </div>
        <div
          onClick={changeAside}
          className={classNames(
            "fixed top-0 bottom-0 right-0 bg-mask -z-10 left_bg_transtion",
            showMask ? "left-[72px] !z-10" : "",
          )}
        ></div>
      </section>
    </div>
  );
};

export default Layout;
