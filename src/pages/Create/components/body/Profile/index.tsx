import AvatartAndBackground from "../../../../../components/AvatartAndBackground";
import ProfileName from "./Name";
import ProfileAbout from "./About";
import ProfileWebsite from "./Website";
import ProfileTelegram from "./Telegram";
import ProfileTwitter from "./Twitter";
import ProfileDiscord from "./Discord";
import FormButton from "../../Form/FormButton";
import useIsNext from "@/pages/Create/hook/useIsNext";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setProfileItem} from "@/store/module/create";
import { follow } from "@/api";
import useSignMessageHandler from "@/Hook/common/useSignMessageHandler";
import { useAccount } from "wagmi";

const Profile = () => {
  const dispatch = useAppDispatch();
  const {profileIsNext} = useIsNext();
  const background = useAppSelector((state) => state.create.profile.background);
  const avatar = useAppSelector((state) => state.create.profile.avatar);
  const { getSignature} = useSignMessageHandler();
  const {address} = useAccount();
  const uploadBgSuccess = (url: string) => {
    dispatch(setProfileItem({background: url}));
  };
  const uploaAvatardSuccess = (url: string) => {
    dispatch(setProfileItem({avatar: url}));
  };
  const getdata = ()=>{
    follow({
      sig: getSignature(),
      space: '1232',
      follower: address
    })
  }
  return (
    <div className="w-full">
      <AvatartAndBackground
        background={background}
        avatar={avatar ?? ""}
        onAvatarSuccess={uploaAvatardSuccess}
        onBackgroundSuccess={uploadBgSuccess}
      />
      <ProfileName />
      <ProfileAbout />
      <div className="flex" onClick={getdata}>
        <ProfileWebsite />
        <div className="w-4"></div>
        <ProfileTwitter />
      </div>
      <div className="flex">
        <ProfileDiscord />
        <div className="w-4"></div>
        <ProfileTelegram />
      </div>
      <FormButton classNmae="mt-8" isNext={profileIsNext} disabled={!profileIsNext} />
    </div>
  );
};
export default Profile;

