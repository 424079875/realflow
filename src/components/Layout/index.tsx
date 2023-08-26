import {Outlet} from "react-router-dom";
import Header from "./Header";
import Aside from "./Aside";

const Layout = () => {
  return (
    <div className="w-full min-h-screen flex">
      <Aside />
      <section className="flex-1">
        <Header />
        <Outlet />
      </section>
    </div>
  );
};

export default Layout;
