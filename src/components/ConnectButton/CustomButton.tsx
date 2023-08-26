import {ConnectButton} from "@rainbow-me/rainbowkit";
import Button from "../library/Button";
import {HiOutlineArrowLeftOnRectangle} from "react-icons/hi2";
import AccountModal, {IAccountModalRef} from "./AccountModal";
import {useRef} from "react";
import UserButton from "./UserButton";

const CustomButton = () => {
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
                  <Button onClick={openConnectModal}>
                    <span className="hidden sm:block text-sm">Connect Wallet</span>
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
                  {/* chain */}
                  {/* <button
                    onClick={openChainModal}
                    style={{display: "flex", alignItems: "center"}}
                    type="button"
                  >
                    {chain.hasIcon && (
                      <div
                        style={{
                          background: chain.iconBackground,
                          width: 12,
                          height: 12,
                          borderRadius: 999,
                          overflow: "hidden",
                          marginRight: 4,
                        }}
                      >
                        {chain.iconUrl && (
                          <img
                            alt={chain.name ?? "Chain icon"}
                            src={chain.iconUrl}
                            style={{width: 12, height: 12}}
                          />
                        )}
                      </div>
                    )}
                    {chain.name}
                  </button> */}
                  {/* balance and account */}
                  {/* <Button onClick={opemAccountModal}>
                    <div className="flex items-center gap-2">
                      <img
                        className="w-[18px] h-[18px] rounded-full"
                        src={`https://cdn.stamp.fyi/avatar/${account.address}?s=36`}
                        alt=""
                      />
                      <span className="text-sm pb-[2px]">{account.displayName}</span>
                    </div>
                  </Button> */}
                  <UserButton
                    onClick={opemAccountModal}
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
