import {MarkerAbi} from "@/utils/constants/assets";
import writeContractUtil from "@/web3/writeContract";
import errorMessage from "@/web3/methods/formateError";
import {Message} from "@/utils/toast";

import {useTranslation} from "react-i18next";
import {useState} from "react";
import useEnvMarkerAddress from "@/Hook/common/useEnvMarkerAddress";

const useCancel = () => {
  const contractAddress = useEnvMarkerAddress();
  const [isPaying, setIsPaying] = useState<boolean>(false);
  const {t} = useTranslation();

  let orderId: string = "";
  const cancelOrder = async (_orderId: string) => {
    try {
      orderId = _orderId;
      setIsPaying(true);
      await buyContract();
      setIsPaying(false);
      Message.success(t("mine.cancelSul"));
    } catch (err) {
      setIsPaying(false);
      //console.log("err", err);
      errorMessage(err);
    }
  };

  const buyContract = async () => {
    await writeContractUtil({
      contractAddress,
      abi: MarkerAbi,
      functionName: "cancelOrder",
      args: [orderId],
    });
  };
  return {
    cancelOrder,
    isPaying,
  };
};

export default useCancel;
