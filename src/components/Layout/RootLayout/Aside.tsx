// import {useMediaQuery} from "usehooks-ts";
// import ThemeToggle from "../../ThemeToggle";
import classNames from "classnames";
import "./style.css";
import {Link} from "react-router-dom";
import {Drawer} from "antd";
import {useAppSelector} from "@/store/hook";
import {useMatch} from "react-router-dom";
interface IHeader {
  changeAside: () => void;
}
const Aside = ({changeAside}: IHeader) => {
  const showAside = useAppSelector((state) => state.common.showAside);
  const pageNavList = [
    {
      label: "发布",
      path: "/create",
    },
    {
      label: "投资",
      path: "/explore",
    },
    {
      label: "交易",
      path: "/trade",
    },
    {
      label: "文档",
      path: "#",
    },
  ];
  function useIsActive(path) {
    const match = useMatch(path);
    return Boolean(match);
  }
  return (
    <Drawer
      className="fixed !bg-[#FCFCFCE5] [&>*]:!p-0"
      styles={{mask: {backdropFilter: "blur(2px)"}}}
      width={196}
      closable={false}
      onClose={changeAside}
      open={showAside}
      getContainer={false}
    >
      <div className="pt-4 w-[196px]">
        {pageNavList.map((item, index) => {
          const isActive = useIsActive(item.path);
          return (
            <Link
              className={classNames(
                "flex items-center h-[55px] mb-1",
                isActive ? "bg-gradient-to-r from-white to-white-0" : "",
              )}
              to={`${item.path}`}
              key={`${item.path}-${index}-link`}
              onClick={changeAside}
            >
              <div
                className={classNames(
                  "w-[7px] h-9 rounded-r-full mr-8",
                  isActive ? "bg-[#0325FF]" : "bg-transparent",
                )}
              ></div>
              <span className="text-base text-[#040404] font-bold">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </Drawer>
  );
};

export default Aside;
