import {useEffect} from "react";
import {Outlet, useLocation, useParams} from "react-router-dom";
import Header from "./Header";
import {useMediaQuery} from "usehooks-ts";
import classNames from "classnames";
import "./style.css";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setAside, setIsPc} from "@/store/module/common";
import Footer from "./Footer";
import Aside from "@/components/Layout/RootLayout/Aside";
const Layout = () => {
  const isPc = useMediaQuery("(min-width: 1012px)");
  const dispatch = useAppDispatch();
  const location = useLocation();
  const params = useParams();
  const showAside = useAppSelector((state) => state.common.showAside);

  useEffect(() => {
    dispatch(setIsPc(isPc));
  }, [isPc, dispatch]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location, params]);

  const changeAside = () => {
    dispatch(setAside(!showAside));
  };

  return (
    <div className="w-full min-h-screen flex font">
      {/* <Aside showAside={showAside} /> */}
      <section className={classNames("flex-1 padding_transtion overflow-hidden relative")}>
        <Header changeAside={changeAside} />
        <div className="h-full relative overflow-hidden bg-global-bg lg:pt-[66px] max-lg:mt-[54px]">
          <Outlet />
          <Footer />
          <Aside changeAside={changeAside} />
        </div>
      </section>
    </div>
  );
};

export default Layout;
