import useDaoBaseInfo from "../hook/useDaoBaseInfo";
import Loading from "@/components/library/Loading";
import StepBox from "@/pages/Create/components/body/StepBox";
import Avatar from "@/components/library/Avatar";

const Member = () => {
  const {loading} = useDaoBaseInfo();

  if (loading) {
    return (
      <div className="w-full p-6">
        <Loading />
      </div>
    );
  }
  return (
    <div className="flex-1">
      <StepBox title="dao.aside.member">
        <div className="my-6 bg-nav-bg rounded-xl">
          <div className="border-b last:border-none p-5 flex items-center">
            <Avatar image={""} rounded={true} className=" flex-shrink-0" />
            <span className="pl-3 text-xs">uwwq…wesa</span>
          </div>
        </div>
      </StepBox>
    </div>
  );
};

export default Member;
