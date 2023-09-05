import StatusBar from "@/components/StatusBar";
import VoteCount from "./VoteCount";

const Aside = () => {
  return (
    <div className="static md:fixed md:top-[72px] md:right-0 w-full md:h-screen md:max-w-[340px] p-4 md:border-l">
      <VoteCount count={"10"} symbol={"YAS"} status={0} />
      <StatusBar
        agreeCount={10}
        disagreeCount={0}
        abstainCount={10}
        vote={1000}
        voteSymbal={"YAS"}
      />
    </div>
  );
};

export default Aside;
