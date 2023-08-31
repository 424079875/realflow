import {useEffect, useMemo, useState} from "react";
import {Outlet, useLocation} from "react-router-dom";
import Header from "./Header";
import Aside from "./Aside";
import {useMediaQuery} from "usehooks-ts";
import classNames from "classnames";
import "./style.css";
const Layout = () => {
  const location = useLocation();
  const [showAside, setShowAside] = useState<boolean>(true);
  const isPc = useMediaQuery("(min-width: 1012px)");
  useEffect(() => {
    setShowAside(isPc);
  }, [isPc]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  const changeAside = () => {
    setShowAside((val) => !val);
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
        <Header showAside={showAside} asidePadding={asidePadding} changeAside={changeAside} />
        <div className="pt-[72px] overflow-hidden">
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
