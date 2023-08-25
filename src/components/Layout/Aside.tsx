import imgUrl from "@/utils/constants/imgUrl";
const Aside = () => {
  return (
    <aside className="w-0 text-center overflow-hidden lg:w-[72px] duration-300 ease-in-out">
      <div className="w-full h-full border-r border-border-color">
        <a href="/" className="inline-flex w-full h-[72px] justify-center items-center">
          <img className="w-[32px] h-[32px]" src={imgUrl.Logo} alt="" />
        </a>
      </div>
    </aside>
  );
};

export default Aside;
