import {HiOutlineArrowLeftOnRectangle} from "react-icons/hi2";
import {useConnectModal} from "@rainbow-me/rainbowkit";
import Button from "../library/Button";

const ConnectButton = () => {
  const {openConnectModal} = useConnectModal();
  const handleButton = () => {
    console.log("button");
    openConnectModal && openConnectModal();
  };
  return (
    <Button onClick={handleButton}>
      <span className="hidden sm:block text-sm">Connect Wallet</span>
      <HiOutlineArrowLeftOnRectangle size={20} className="sm:hidden inline-block" />
    </Button>
  );
};

export default ConnectButton;
