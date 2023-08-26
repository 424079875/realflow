import {configureChains, createConfig} from "wagmi";
import {mainnet, polygon, optimism, arbitrum, base, zora} from "wagmi/chains";
import {getDefaultWallets} from "@rainbow-me/rainbowkit";
import {publicProvider} from "wagmi/providers/public";
export const {chains, publicClient} = configureChains(
  [mainnet, polygon, optimism, arbitrum, base, zora],
  [publicProvider()],
);
const {connectors} = getDefaultWallets({
  appName: "Snappoll",
  projectId: "78d35262e2fd1f21476f35b7dde244b8",
  chains,
});
export const wagmiConfig = createConfig({
  autoConnect: true,
  connectors,
  publicClient,
});
