import Aside from "./Aside";
import {Outlet} from "react-router-dom";
const DaoLayout = () => {
  return (
    <>
      <div className="h-full max-w-[940px] flex justify-center overflow-hidden mx-auto">
        <Aside />
        <Outlet />
      </div>
    </>
  );
};

export default DaoLayout;
