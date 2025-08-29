import {RiTwitterXFill} from "react-icons/ri";
import {FaTelegramPlane} from "react-icons/fa";

const Join2 = () => {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 text-text-color">
      {/* <span className=" text-sm">{t("home.join")}</span> */}
      <div className="flex items-center gap-12">
        <a href="/">
          <RiTwitterXFill
            className="text-global-bg cursor-pointer hover:text-[#DBA740]"
            size={30}
          />
        </a>
        <a href="/">
          <FaTelegramPlane
            className="text-global-bg cursor-pointer hover:text-[#DBA740]"
            size={30}
          />
        </a>
      </div>
    </div>
  );
};

export default Join2;
