import {configureChains, createConfig} from "wagmi";
import {getDefaultWallets} from "@rainbow-me/rainbowkit";
import {publicProvider} from "wagmi/providers/public";
import {pegoChain, pegoTestnetChain} from "./pegoChainInfo";
const env = import.meta.env.VITE_ENV;
export const {chains, publicClient} = configureChains(
  [env === "prod" ? pegoChain : pegoTestnetChain],
  [publicProvider()],
);
const {connectors} = getDefaultWallets({
  appName: "Snappoll",
  projectId: "78d35262e2fd1f21476f35b7dde244b8", // TODO - relavant projectId in cloud.walletconnect.com
  chains,
});
export const wagmiConfig = createConfig({
  autoConnect: true,
  connectors,
  publicClient,
});
