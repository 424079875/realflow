import Join from "./components/Join";
import LearMore from "./components/LearMore";
import Slogon from "./components/Slogon";
import Started from "./components/Started";
import HomeTips from "./components/Tips";
const Home = () => {
  return (
    <div className="w-full bg-global-bg text-text-color">
      <Slogon />
      <div className="px-6 mx-auto max-w-screen-md py-6">
        <HomeTips />
        <Started />
        <LearMore />
        <Join />
      </div>
    </div>
  );
};

export default Home;
