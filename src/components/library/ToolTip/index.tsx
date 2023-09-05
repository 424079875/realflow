import {CSSProperties, PropsWithChildren} from "react";
import {Tooltip as ReactTooltip} from "react-tooltip";
import classNames from "classnames";
import "./style.css";
import {useTranslation} from "react-i18next";

interface IToolTip {
  position?:
    | "top"
    | "top-start"
    | "top-end"
    | "right"
    | "right-start"
    | "right-end"
    | "bottom"
    | "bottom-start"
    | "bottom-end"
    | "left"
    | "left-start"
    | "left-end";
  content: string;
  anchor: string;
  className?: string;
  style?: CSSProperties;
}

const ToolTip = (props: PropsWithChildren<IToolTip>) => {
  const {t} = useTranslation();
  const {
    children,
    position = "top",
    content,
    anchor,
    style,
    className = "!bg-nftCardBgInvert !text-textInvert !rounded",
  } = props;

  return (
    <>
      {children}
      <ReactTooltip
        style={{zIndex: 22, ...style}}
        className={classNames(className)}
        anchorSelect={anchor}
        place={position}
        content={t(content)}
      />
    </>
  );
};

export default ToolTip;
