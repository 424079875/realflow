import {PropsWithChildren} from "react";

interface ITitleBox {
  title: string;
}
const TitleBox = (props: PropsWithChildren<ITitleBox>) => {
  const {title, children} = props;
  return (
    <div className="flex flex-col pt-6">
      <h3 className=" text-base font-medium">{title}</h3>
      <div className="flex gap-2 pt-3">{children}</div>
    </div>
  );
};

export default TitleBox;
