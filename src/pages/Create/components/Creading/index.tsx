import Loading from "@/components/library/Loading";
import {useAppSelector} from "@/store/hook";
import {chainInfo} from "@/utils/constants/global";
import {useEffect} from "react";
import {useTranslation} from "react-i18next";
import {HiOutlineCheck, HiOutlineClock, HiOutlineExclamationCircle} from "react-icons/hi";
const Creading = () => {
  const href = chainInfo.scan;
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
      <div className="pt-4 pl-1.5 flex flex-col gap-4 overflow-hidden">
        {creatingStep.map((item) => {
          return (
            <div key={item.id} className="flex items-center gap-6">
              {item.state === 0 && <Loading min className="text-text-color" />}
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
              <div className="flex flex-col flex-1 w-1">
                <h4 className="break-words">{t(item.label)}</h4>
                {item.hash && (
                  <a
                    className="text-sm break-words"
                    href={`${href}/tx/${item.hash}`}
                    target="_bank"
                  >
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
