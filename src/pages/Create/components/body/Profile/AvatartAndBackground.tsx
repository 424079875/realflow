import AvatarUpload from "@/feature/Upload/AvatarUpload";
import BackgroundUpload from "@/feature/Upload/BackgroundUpload";

const AvatartAndBackground = () => {
  return (
    <div className=" relative w-full h-[100px] mb-[50px]">
      <BackgroundUpload />
      <AvatarUpload className="absolute left-6 -bottom-1/3" />
    </div>
  );
};

export default AvatartAndBackground;
