import Button from "@/components/library/Button";
import useDaoBaseInfo from "@/pages/Dao/hook/useDaoBaseInfo";
import {useAppDispatch} from "@/store/hook";
import {setIsReloadDetail} from "@/store/module/proposals";
import {GovernorAbi} from "@/utils/constants/assets";
import {timeStampToDate} from "@/utils/formate/formateTime";
import errorMessage from "@/web3/methods/formateError";
import {multicallResult} from "@/web3/methods/multicallStatusAndResult";
import writeContractUtil from "@/web3/writeContract";
import dayjs from "dayjs";
import {useMemo, useState} from "react";
import {useTranslation} from "react-i18next";
import {useAccount} from "wagmi";
const Active = ({
  voteStatus,
  owner,
  eta,
  proposalsId,
}: {
  voteStatus: multicallResult;
  owner: string;
  eta: string;
  proposalsId: string;
}) => {
  const dispatch = useAppDispatch();
  const {address} = useAccount();
  const {t} = useTranslation();
  const {overview} = useDaoBaseInfo();
  const [loading, setLoading] = useState<{
    queue: boolean;
    execution: boolean;
    cancel: boolean;
  }>({
    queue: false,
    execution: false,
    cancel: false,
  });
  const isShowQueue = useMemo(() => {
    return address && voteStatus?.state === 4;
  }, [voteStatus?.state, address]);

  const isShowExecution = useMemo(() => {
    const currentTimeStamp = dayjs().valueOf();
    return (
      address &&
      eta !== "0" &&
      voteStatus?.state === 5 &&
      parseInt(eta || "0") < currentTimeStamp / 1000
    );
  }, [voteStatus?.state, eta, address]);

  const isShowCancel = useMemo(() => {
    return (
      owner === address?.toLocaleLowerCase() && voteStatus?.state !== 2 && voteStatus?.state !== 7
    );
  }, [voteStatus?.state, address, owner]);

  const confirmCancel = async () => {
    try {
      setLoading({...loading, cancel: true});
      await writeContractUtil({
        contractAddress: overview?.id,
        abi: GovernorAbi,
        functionName: "cancel",
        args: [proposalsId.split("|")[0]],
      });
      setLoading({...loading, cancel: false});
      dispatch(setIsReloadDetail(true));
    } catch (err) {
      setLoading({...loading, cancel: false});
      errorMessage(err);
    }
  };

  const confirmExecution = async () => {
    try {
      setLoading({...loading, execution: true});
      await writeContractUtil({
        contractAddress: overview?.id,
        abi: GovernorAbi,
        functionName: "execute",
        args: [proposalsId.split("|")[0]],
      });
      setLoading({...loading, cancel: false});
      dispatch(setIsReloadDetail(true));
    } catch (err) {
      setLoading({...loading, cancel: false});
      errorMessage(err);
    }
  };

  const confirmQueue = async () => {
    try {
      setLoading({...loading, queue: true});
      await writeContractUtil({
        contractAddress: overview?.id,
        abi: GovernorAbi,
        functionName: "queue",
        args: [proposalsId.split("|")[0]],
      });
      setLoading({...loading, queue: false});
      dispatch(setIsReloadDetail(true));
    } catch (err) {
      setLoading({...loading, queue: false});
      errorMessage(err);
    }
  };

  if (voteStatus?.state === 7 || voteStatus?.state === 2) {
    return null;
  }
  return (
    <>
      {(isShowExecution || isShowQueue || isShowCancel || (!isShowQueue && eta !== "0")) && (
        <div className="bg-nav-bg rounded-xl p-4 shadow-cardShow mb-5">
          {!isShowQueue && eta !== "0" && (
            <>
              <h2 className="pb-3 text-base tracking-wider">{t("proposals.detail.eta")}</h2>
              <div className="flex gap-3 mb-5">
                <span>{timeStampToDate(eta)}</span>
              </div>
            </>
          )}
          {isShowExecution ||
            isShowQueue ||
            (isShowCancel && (
              <>
                <h2 className="pb-3 text-base tracking-wider">{t("proposals.detail.active")}</h2>
                <div className="flex gap-3 gap-03">
                  {isShowExecution && (
                    <Button
                      loading={loading.execution}
                      className="h-auto py-2 px-4"
                      onClick={confirmExecution}
                    >
                      {t("proposals.create.execute")}
                    </Button>
                  )}
                  {isShowQueue && (
                    <Button
                      loading={loading.queue}
                      className="h-auto py-2 px-4"
                      onClick={confirmQueue}
                    >
                      {t("proposals.detail.queue")}
                    </Button>
                  )}

                  {isShowCancel && (
                    <Button
                      loading={loading.cancel}
                      className="h-auto py-2 px-4 border-error !text-error  bg-nav-bg"
                      onClick={confirmCancel}
                    >
                      {t("proposals.detail.cancel")}
                    </Button>
                  )}
                </div>
              </>
            ))}
        </div>
      )}
    </>
  );
};

export default Active;
