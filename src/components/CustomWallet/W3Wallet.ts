import {Chain, Wallet, getWalletConnectConnector} from "@rainbow-me/rainbowkit";
import {W3walletIcon} from "@/utils/constants/assets.ts";
export interface MyWalletOptions {
  projectId: string;
  chains: Chain[];
}

export const w3wallet = ({chains, projectId}: MyWalletOptions): Wallet => ({
  id: "w3wallet",
  name: "W3Wallet",
  iconUrl: W3walletIcon,
  iconBackground: "#fff",
  downloadUrls: {
    android: "https://w3wallet.link/",
    ios: "https://w3wallet.link/",
    qrCode: "https://w3wallet.link/",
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
        instructions: {
          learnMoreUrl: "https://w3wallet.link/",
          steps: [
            {
              description:
                "We recommend putting W3Wallet on your home screen for faster access to your wallet.",
              step: "install",
              title: "Open the W3Wallet app",
            },
            {
              description:
                "After you scan, a connection prompt will appear for you to connect your wallet.",
              step: "scan",
              title: "Tap the scan button",
            },
          ],
        },
      },
    };
  },
});
