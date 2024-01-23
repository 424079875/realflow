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
import {pegoChain, pegoTestnetChain} from "./pegoChainInfo";
export const {chains, publicClient} = configureChains(
  [pegoChain, pegoTestnetChain],
  [publicProvider()],
);
const projectId = "e35bd271f9c65379be77e3961f605da9";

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
