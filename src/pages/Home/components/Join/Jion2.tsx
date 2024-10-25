import {RiTwitterXFill} from "react-icons/ri";
import {FaTelegramPlane} from "react-icons/fa";

const Join2 = () => {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 text-text-color">
      {/* <span className=" text-sm">{t("home.join")}</span> */}
      <div className="flex items-center gap-6">
        <a href="/" className=" bg-text-color md:hover:bg-primary-color block rounded-full p-1">
          <RiTwitterXFill className="text-global-bg cursor-pointer" size={16} />
        </a>
        <a href="/" className=" bg-text-color md:hover:bg-primary-color block rounded-full p-1">
          <FaTelegramPlane className="text-global-bg cursor-pointer" size={16} />
        </a>
      </div>
    </div>
  );
};

export default Join2;
