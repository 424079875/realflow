import Aside from "./Aside";
import {Outlet} from "react-router-dom";
const DaoLayout = () => {
  return (
    <>
      <Aside />
      <div className="h-full overflow-hidden ml-0 lg:ml-[240px] mr-0 xl:mr-[240px] border-r">
        <Outlet />
      </div>
    </>
  );
};

export default DaoLayout;
