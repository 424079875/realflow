import {configureChains, createConfig} from "wagmi";
import {connectorsForWallets} from "@rainbow-me/rainbowkit";
import {publicProvider} from "wagmi/providers/public";
import {
  injectedWallet,
  metaMaskWallet,
  bitKeepWallet,
  okxWallet,
  walletConnectWallet,
} from "@rainbow-me/rainbowkit/wallets";
import {w3wallet} from "@components/CustomWallet/W3Wallet";
import {pegoChain, pegoTestnetChain, pandoraTestnetChain} from "./pegoChainInfo";
export const {chains, publicClient} = configureChains(
  [pandoraTestnetChain, pegoChain, pegoTestnetChain],
  [publicProvider()],
);
const projectId = "ff4de61f63230b6490dc1dbdfe2db063"; // TODO - relavant projectId in cloud.walletconnect.com

const connectors = connectorsForWallets([
  {
    groupName: "Recommended",
    wallets: [
      injectedWallet({chains}),
      w3wallet({
        projectId,
        chains,
      }),
      metaMaskWallet({
        projectId,
        chains,
      }),
      bitKeepWallet({
        projectId,
        chains,
      }),
      okxWallet({
        projectId,
        chains,
      }),
      walletConnectWallet({projectId, chains}),
    ],
  },
]);
export const wagmiConfig = createConfig({
  autoConnect: true,
  connectors,
  publicClient,
});
