import {ConnectButton} from "@rainbow-me/rainbowkit";
import Button from "../../library/Button";
import {HiOutlineArrowLeftOnRectangle} from "react-icons/hi2";
import AccountModal, {IAccountModalRef} from "./AccountModal";
import {useRef} from "react";
import UserButton from "./UserButton";
import {useTranslation} from "react-i18next";

const CustomButton = () => {
  const {t} = useTranslation();
  const accountModalRef = useRef<IAccountModalRef>(null);
  const opemAccountModal = () => {
    accountModalRef.current?.open();
  };
  return (
    <ConnectButton.Custom>
      {({account, chain, openConnectModal, mounted}) => {
        const connected = mounted && account && chain;
        return (
          <div>
            {(() => {
              // not connect
              if (!connected) {
                return (
                  <Button
                    onClick={openConnectModal}
                    className="rounded-lg !h-[36px]  bg-nav-bg dark:border-white/20"
                  >
                    <span className="hidden sm:block text-sm">{t("header.connect")}</span>
                    <HiOutlineArrowLeftOnRectangle size={20} className="sm:hidden inline-block" />
                  </Button>
                );
              }
              // if (chain.unsupported) {
              //   return (
              //     <button onClick={openChainModal} type="button">
              //       Wrong network
              //     </button>
              //   );
              // }

              //connect
              return (
                <div style={{display: "flex", gap: 12}}>
                  <UserButton
                    onClick={opemAccountModal}
                    className="rounded-lg !h-[36px] bg-nav-bg dark:border-white/20"
                    address={account.address}
                    displayName={account.displayName}
                  />
                  <AccountModal
                    ref={accountModalRef}
                    address={account.address}
                    displayName={account.displayName}
                  />
                </div>
              );
            })()}
          </div>
        );
      }}
    </ConnectButton.Custom>
  );
};

export default CustomButton;
