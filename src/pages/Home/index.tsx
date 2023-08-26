import Join from "./components/Join";
import LearMore from "./components/LearMore";
import Started from "./components/Started";
import HomeTips from "./components/Tips";
import "./home.css";
const Home = () => {
  return (
    <div className="w-full bg-global-bg text-text-color">
      <div className="py-20 mb-6 border-b hero">
        <div className="w-full max-w-screen-md mx-auto">
          <span className="block w-[580px] mb-4 mono text-2xl md:text-3xl lg:text-44">
            The governance stack for your organization.
          </span>
        </div>
        {/* <div className="px-3 mx-auto max-w-screen-md my-1">
        </div> */}
      </div>
      <div className="px-3 mx-auto max-w-screen-md pb-6">
        <HomeTips />
        <Started />
        <LearMore />
        <Join />
      </div>
    </div>
  );
};

export default Home;
