import {ConnectButton} from "@rainbow-me/rainbowkit";
import Button from "../../library/Button";
import UserButton from "./UserButton";
import {useTranslation} from "react-i18next";
import {Dropdown, MenuProps} from "antd";
import {Link} from "react-router-dom";
import {disconnect} from "wagmi/actions";
import {IoWallet} from "react-icons/io5";
const CustomButton = () => {
  const {t} = useTranslation();

  const items: MenuProps["items"] = [
    {
      key: "1",
      label: (
        <Link to="/mine/project">
          <div className="w-full text-center py-1 border-b">{t("header.myProjects")}</div>
        </Link>
      ),
    },
    {
      key: "2",
      label: (
        <Link to="/mine/sell">
          <div className="w-full text-center py-1 border-b">{t("header.mySell")}</div>
        </Link>
      ),
    },
    {
      key: "3",
      label: (
        <Link to="/mine/order">
          <div className="w-full text-center py-1 border-b">{t("header.orderHistory")}</div>
        </Link>
      ),
    },
    {
      key: "4",
      label: (
        <div className="w-full text-center py-1" onClick={() => disconnect()}>
          {t("header.logout")}
        </div>
      ),
    },
  ];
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
                    className="flex max-lg:!p-0 items-center gap-2 rounded-xl !h-[44px]  bg-nav-bg border-none"
                  >
                    <IoWallet size={24} />
                    <span className="hidden lg:block text-base font-bold">
                      {t("header.connect")}
                    </span>
                    {/* <HiOutlineArrowLeftOnRectangle size={20} className="sm:hidden inline-block" /> */}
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
                  <Dropdown menu={{items}} placement="bottom" arrow>
                    <div>
                      <UserButton
                        className="rounded-xl !h-[44px] bg-nav-bg max-lg:!p-0 border-none"
                        address={account.address}
                        displayName={account.displayName}
                      />
                    </div>
                  </Dropdown>

                  {/* <AccountModal
                    ref={accountModalRef}
                    address={account.address}
                    displayName={account.displayName}
                  /> */}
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
