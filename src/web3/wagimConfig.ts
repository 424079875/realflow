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
  projectId: "e35bd271f9c65379be77e3961f605da9", // TODO - relavant projectId in cloud.walletconnect.com
  chains,
});
export const wagmiConfig = createConfig({
  autoConnect: true,
  connectors,
  publicClient,
});
