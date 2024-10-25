import useDaoBaseInfo from "../hook/useDaoBaseInfo";
import Loading from "@/components/library/Loading";
import StepBox from "@/pages/Create/components/body/StepBox";
import Avatar from "@/components/library/Avatar";
import {getFollowAllUser} from "@/api";
import {useEffect, useState} from "react";
import {getAddressAvatar} from "@/utils/getAvatar";
import formateAddress from "@/utils/formate/formateAddress";
import {useMediaQuery} from "usehooks-ts";
import {useAppSelector} from "@/store/hook";
interface IMember {
  follower: string;
  is_admin: boolean;
}
const Member = () => {
  const {loading, overview} = useDaoBaseInfo();
  const [members, setMembers] = useState<IMember[]>([]);
  const isPc = useMediaQuery("(min-width: 768px)");
  const followList = useAppSelector((state) => state.common.followList);
  useEffect(() => {
    if (overview?.hash) {
      getFollowAllUser({
        space: overview?.hash,
      }).then((res) => {
        if (res.data) {
          setMembers(res.data);
          console.log(res.data);
        }
      });
    }
  }, [overview.hash, followList]);

  return (
    <div className="flex-1">
      <StepBox title="dao.aside.member">
        <div className="my-6 bg-nav-bg rounded-xl">
          {loading && <Loading />}
          {!loading &&
            members &&
            members.map((item) => (
              <div
                className="border-b relative last:border-none p-5 flex items-center"
                key={item.follower}
              >
                <Avatar
                  image={getAddressAvatar(item.follower)}
                  rounded={true}
                  className=" flex-shrink-0"
                />
                <span className="pl-3 text-xs flex-1">
                  {isPc ? item.follower : formateAddress(item.follower)}
                </span>
                {item.is_admin && (
                  <div className={`px-3 py-2  text-xs rounded-full text-white bg-primary-color`}>
                    Admin
                  </div>
                )}
              </div>
            ))}
        </div>
      </StepBox>
    </div>
  );
};

export default Member;
