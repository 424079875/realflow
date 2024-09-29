import {Chain, Wallet, getWalletConnectConnector} from "@rainbow-me/rainbowkit";
import {AthenaWalletIcon} from "@/utils/constants/assets.ts";
export interface MyWalletOptions {
  projectId: string;
  chains: Chain[];
}

export const athenaWallet = ({chains, projectId}: MyWalletOptions): Wallet => ({
  id: "athenaWallet",
  name: "Athena Wallet",
  iconUrl: AthenaWalletIcon,
  iconBackground: "#fff",
  downloadUrls: {
    android: "https://athenawallet.net/",
    ios: "https://athenawallet.net/",
    qrCode: "https://athenawallet.net/",
  },
  createConnector: () => {
    const connector = getWalletConnectConnector({projectId, chains});
    return {
      connector,
      mobile: {
        getUri: async () => {
          const provider = await connector.getProvider();
          const uri = await new Promise<string>((resolve) => provider.once("display_uri", resolve));
          return uri;
        },
      },
      qrCode: {
        getUri: async () => {
          const provider = await connector.getProvider();
          const uri = await new Promise<string>((resolve) => provider.once("display_uri", resolve));
          return uri;
        },
        // instructions: {
        //   learnMoreUrl: "https://w3wallet.link/",
        //   steps: [
        //     {
        //       description:
        //         "We recommend putting W3Wallet on your home screen for faster access to your wallet.",
        //       step: "install",
        //       title: "Open the W3Wallet app",
        //     },
        //     {
        //       description:
        //         "After you scan, a connection prompt will appear for you to connect your wallet.",
        //       step: "scan",
        //       title: "Tap the scan button",
        //     },
        //   ],
        // },
      },
    };
  },
});
