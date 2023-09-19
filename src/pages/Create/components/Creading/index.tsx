import useScanHref from "@/Hook/common/useScanHref";
import Loading from "@/components/library/Loading";
import {useAppSelector} from "@/store/hook";
import {useEffect} from "react";
import {useTranslation} from "react-i18next";
import {HiOutlineCheck, HiOutlineClock, HiOutlineExclamationCircle} from "react-icons/hi";
const Creading = () => {
  const href = useScanHref();
  // const dispatch = useAppDispatch();
  const {t} = useTranslation();
  const creatingStep = useAppSelector((state) => state.create.creatingStep);
  useEffect(() => {
    return () => {
      //console.log("卸载");
    };
  }, []);
  return (
    <div>
      <h1 className=" text-text-color text-3xl">{t("create.creating.title")}</h1>
      <p className=" text-sm block pt-2">{t("create.creating.tips")}</p>
      <div className="pt-4 flex flex-col gap-4">
        {creatingStep.map((item) => {
          return (
            <div key={item.id} className="flex items-center gap-6">
              {item.state === 0 && <Loading className="text-text-color" />}
              {item.state === 1 && (
                <span className="flex justify-center items-center">
                  <HiOutlineClock size={20} />
                </span>
              )}
              {item.state === 2 && (
                <span className="flex justify-center items-center text-green-500">
                  <HiOutlineCheck size={20} />
                </span>
              )}
              {item.state === 3 && (
                <span className="flex justify-center items-center text-red-500">
                  <HiOutlineExclamationCircle size={20} />
                </span>
              )}
              <div className="flex flex-col">
                <h4>{t(item.label)}</h4>
                {item.hash && (
                  <a className="text-sm" href={`${href}/tx/${item.hash}`} target="_bank">
                    {item.hash}
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Creading;
