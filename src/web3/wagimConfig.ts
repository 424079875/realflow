import {configureChains, createConfig} from "wagmi";
import {getDefaultWallets} from "@rainbow-me/rainbowkit";
import {publicProvider} from "wagmi/providers/public";
import {pegoChain, pegoTestnetChain} from "./pegoChainInfo";
export const {chains, publicClient} = configureChains(
  [pegoChain, pegoTestnetChain],
  [publicProvider()],
);
const {connectors} = getDefaultWallets({
  appName: "Snappoll",
  projectId: "ff4de61f63230b6490dc1dbdfe2db063", // TODO - relavant projectId in cloud.walletconnect.com
  chains,
});
export const wagmiConfig = createConfig({
  autoConnect: true,
  connectors,
  publicClient,
});
