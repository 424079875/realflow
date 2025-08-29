import {MarkerAbi} from "@/utils/constants/assets";
import writeContractUtil from "@/web3/writeContract";
import {readContract} from "@wagmi/core";
import {erc20ABI} from "@wagmi/core";
import {useAccount} from "wagmi";
// import usePayTokenAddress from "@/Hook/common/usePayTokenAddress";
import {useNavigate} from "react-router-dom";
import errorMessage from "@/web3/methods/formateError";
import {Message} from "@/utils/toast";
import {chainInfo} from "@/utils/constants/global";

import {useTranslation} from "react-i18next";
import {useState} from "react";
import useEnvMarkerAddress from "@/Hook/common/useEnvMarkerAddress";

const useSell = () => {
  const navigate = useNavigate();
  const {address} = useAccount();
  const envChainId = chainInfo.chainId;
  const contractAddress = useEnvMarkerAddress();
  const [isPaying, setIsPaying] = useState<boolean>(false);
  const {t} = useTranslation();

  let tokenAddress: string = "";
  let quoteTokenAddress: string = "";
  let amount: string = "";
  let price: string = "";
  const createOrder = async (
    _tokenAddress: string,
    _quoteTokenAddress: string,
    _amount: string,
    _price: string,
  ) => {
    try {
      tokenAddress = _tokenAddress;
      quoteTokenAddress = _quoteTokenAddress;
      amount = _amount;
      price = _price;
      //console.log(createInfo);
      //step1 approve
      setIsPaying(true);
      await checkApprove();
      // step2
      await buyContract();
      setIsPaying(false);
      navigate("/trade");
      Message.success(t("trade.sellSuc"));
    } catch (err) {
      setIsPaying(false);
      //console.log("err", err);
      errorMessage(err);
    }
  };

  const checkApprove = async () => {
    //get approve balance
    if (tokenAddress !== "0x0000000000000000000000000000000000000000") {
      const approveBalance = await readContract({
        address: tokenAddress as `0x${string}`,
        abi: erc20ABI,
        chainId: envChainId,
        functionName: "allowance",
        args: [address as `0x${string}`, contractAddress],
      });
      const isNeedApprive = parseFloat(approveBalance.toString()) < parseFloat(amount);
      if (isNeedApprive) {
        await approve();
      }
    }
  };
  const approve = async () => {
    const res = await writeContractUtil({
      contractAddress: tokenAddress,
      abi: erc20ABI,
      functionName: "approve",
      args: [contractAddress, amount],
    });
    return res.blockHash;
  };
  const buyContract = async () => {
    await writeContractUtil({
      contractAddress,
      abi: MarkerAbi,
      functionName: "createOrder",
      args: [tokenAddress, quoteTokenAddress, amount, price],
    });
  };
  return {
    createOrder,
    isPaying,
  };
};

export default useSell;
