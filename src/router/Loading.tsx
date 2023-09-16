import Loading from "@/components/library/Loading";

const RouterLoading = () => {
  return (
    <div className=" fixed top-0 left-0 bottom-0 right-0 flex justify-center items-center">
      <Loading size={32} className=" text-text-color" />
    </div>
  );
};

export default RouterLoading;
