import {Outlet} from "react-router-dom";
import Aside from "./Aside";

const SettingLayout = () => {
  return (
    <div className="flex w-full h-full">
      <Aside />
      <Outlet />
    </div>
  );
};

export default SettingLayout;
