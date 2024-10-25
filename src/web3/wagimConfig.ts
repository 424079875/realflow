import {configureChains, createConfig} from "wagmi";
import {connectorsForWallets} from "@rainbow-me/rainbowkit";
import {publicProvider} from "wagmi/providers/public";
import {
  injectedWallet,
  metaMaskWallet,
  okxWallet,
  walletConnectWallet,
} from "@rainbow-me/rainbowkit/wallets";
// import {w3wallet} from "@components/CustomWallet/W3Wallet";
import {pandoraTestnetChain} from "./pegoChainInfo";
// import {athenaWallet} from "@/components/CustomWallet/AthenaWallet";
export const {chains, publicClient} = configureChains([pandoraTestnetChain], [publicProvider()]);
const projectId = "f4b8af81d7f1e5c79ce171505fc86fe1"; // TODO - relavant projectId in cloud.walletconnect.com

const connectors = connectorsForWallets([
  {
    groupName: "Recommended",
    wallets: [
      injectedWallet({chains}),
      // w3wallet({
      //   projectId,
      //   chains,
      // }),
      metaMaskWallet({
        projectId,
        chains,
      }),
      okxWallet({
        projectId,
        chains,
      }),
      walletConnectWallet({projectId, chains}),
      // athenaWallet({projectId, chains}),
    ],
  },
]);
export const wagmiConfig = createConfig({
  autoConnect: true,
  connectors,
  publicClient,
});
