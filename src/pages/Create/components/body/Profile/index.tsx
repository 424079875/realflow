import AvatartAndBackground from "./AvatartAndBackground";
import ProfileName from "./Name";
import ProfileAbout from "./About";
import ProfileWebsite from "./Website";
import ProfileGithub from "./Github";
import ProfileTwitter from "./Twitter";
import ProfileDiscord from "./Discord";
import ProfileSymbol from "./Symbol";
import FormButton from "../../Form/FormButton";
import useIsNext from "@/pages/Create/hook/useIsNext";

const Profile = () => {
  const {profileIsNext} = useIsNext();
  return (
    <div className="w-full">
      <AvatartAndBackground />
      <div className="w-full px-6">
        <ProfileName />
        <ProfileAbout />
        <ProfileWebsite />
        <ProfileGithub />
        <ProfileTwitter />
        <ProfileDiscord />
        <ProfileSymbol />
      </div>
      <FormButton isNext={profileIsNext} />
    </div>
  );
};

export default Profile;
