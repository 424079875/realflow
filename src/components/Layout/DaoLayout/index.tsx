import Aside from "./Aside";
import {Outlet} from "react-router-dom";
const DaoLayout = () => {
  return (
    <>
      <div className="h-full md:max-w-[972px] md:flex px-4 justify-center overflow-hidden mx-auto">
        <Aside />
        <Outlet />
      </div>
    </>
  );
};

export default DaoLayout;
