import classNames from "classnames";
import {PropsWithChildren, useMemo} from "react";
import {useTranslation} from "react-i18next";
// tabList={tabList} defaultTab={selectMode} onTabChange={changeTab}
interface ITab {
  tab?: string;
  sticky?: boolean;
  className?: string;
  tabsList?: {name: string; value: string}[];
  defaultTab?: string;
  showBottomBorder?: boolean;
  onTabChange?: (value: string) => void;
}
const Tab = (props: PropsWithChildren<ITab>) => {
  const {
    tab,
    tabsList,
    sticky = true,
    className = "",
    showBottomBorder = true,
    defaultTab,
    onTabChange,
    children,
  } = props;
  const {t} = useTranslation();
  const isShowList = useMemo(() => {
    if (!tab && tabsList && tabsList.length > 0) return true;
    return false;
  }, [tab, tabsList]);
  const handleTabChange = (tabValue: string) => {
    onTabChange && onTabChange(tabValue);
  };
  return (
    <div className="bg-global-bg">
      <div
        className={classNames(
          "eyebrow  py-2 px-6 !text-sm tracking-wider font-semibold  text-secourd-text-color",
          sticky && " sticky z-10 top-[1px] lg:top-[1px]",
          showBottomBorder && "border-b",
          className,
        )}
      >
        {tab && !isShowList && <span>{t(tab)}</span>}
        <div className="flex items-center gap-2">
          {isShowList &&
            tabsList &&
            tabsList.map((item) => (
              <span
                key={item.value}
                className={classNames(
                  "cursor-pointer",
                  defaultTab === item.value && "text-text-color",
                )}
                onClick={() => handleTabChange(item.value)}
              >
                {t(item.name)}
              </span>
            ))}
        </div>
      </div>
      {children}
    </div>
  );
};

export default Tab;
