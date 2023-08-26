import {useState} from "react";
import {Outlet} from "react-router-dom";
import Header from "./Header";
import Aside from "./Aside";
const Layout = () => {
  const [showAside, setShowAside] = useState<boolean>(true);
  const changeAside = () => {
    setShowAside((val) => !val);
  };
  return (
    <div className="w-full min-h-screen flex font">
      <Aside showAside={showAside} />
      <section className="flex-1">
        <Header showAside={showAside} changeAside={changeAside} />
        <Outlet />
      </section>
    </div>
  );
};

export default Layout;
