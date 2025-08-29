import {PdaIcon, PegoIcon} from "./assets";
export enum SupportedChainId {
  PEGO = 20201022,
  PEGO_TESTNET = 123456,
  PDA_TESTNET = 20240727,
  PDA_MAINNET = 140705,
  ROC = 8567,
  BSC_TESTNET = 97,
  BSC_MAINNET = 56,
}
const _chainList = {
  [SupportedChainId.PEGO]: {
    name: "PEGO Mainnet",
    chainId: SupportedChainId.PEGO,
    icon: PegoIcon,
    symbol: "PG",
    weth: "0x0cF4071940782b640d0b595Cb17bDf3E90869d70", // TODO - Wrapped PG (WPG) contract address
    scan: "https://scan.pego.network",
    rpc: "https://pegorpc.com",
    multicall: "0xe4145F9B0d3fda58b289E1D49E6f928951e131b8", // TODO - 'Multicall3.sol' contract address
  },
  [SupportedChainId.PEGO_TESTNET]: {
    name: "PEGO Testnet",
    chainId: SupportedChainId.PEGO_TESTNET,
    icon: PegoIcon,
    symbol: "PG",
    weth: "0x94274b1Ed6E1BDe55fa631f502Aa18512Aa3007b", // TODO - Wrapped PG (WPG) contract address
    scan: "https://scan.pegotest.net",
    rpc: "https://rpc.pegotest.net",
    multicall: "0x8DC273F3BBC8F50c96c44B744499A94d91853878", // TODO - 'Multicall3.sol' contract address
  },
  [SupportedChainId.PDA_TESTNET]: {
    name: "Pandora Testnet",
    chainId: SupportedChainId.PDA_TESTNET,
    icon: PdaIcon,
    symbol: "PDA",
    weth: "0xa1B5135e7c91fb0177Cb111096E44AE53a01d6d1", // TODO - Wrapped PDA (WPDA) contract address
    scan: "https://scan-testnet.pandorachain.org",
    rpc: "https://rpc-testnet.pandorachain.org",
    multicall: "0x12362787E72cD8067660D837F40feB792e307C2b", // TODO - 'Multicall3.sol' contract address
  },
  [SupportedChainId.PDA_MAINNET]: {
    name: "Pandora",
    chainId: SupportedChainId.PDA_MAINNET,
    icon: PdaIcon,
    symbol: "PDA",
    weth: "0x367FBbB9EeE044DD457199162C19e52a29fD1784", // TODO - Wrapped PDA (WPDA) contract address
    scan: "https://scan.pandorachain.org",
    rpc: "https://rpc.pandorachain.org",
    multicall: "0xB76c48a60f125d57C734A0b1a871F7067a541DC6", // TODO - 'Multicall3.sol' contract address
  },
  [SupportedChainId.ROC]: {
    name: "ROC",
    chainId: SupportedChainId.ROC,
    icon: PegoIcon,
    symbol: "ROC",
    weth: "0x749bFeAd973470EEFC66553A2c684f077233f706", // TODO - Wrapped PDA (WPDA) contract address
    scan: "https://roacscan.com",
    rpc: "https://node.rocaggregationchn.com",
    multicall: "0xf4d7D811E0Eb39c2e5A502838e192494966d5334", // TODO - 'Multicall3.sol' contract address
  },
  [SupportedChainId.BSC_MAINNET]: {
    name: "BSC",
    chainId: SupportedChainId.BSC_MAINNET,
    icon: PegoIcon,
    symbol: "BNB",
    weth: "0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c", // TODO - Wrapped PDA (WPDA) contract address
    scan: "https://bscscan.com/",
    rpc: "https://bsc-dataseed1.binance.org",
    multicall: "0xcA11bde05977b3631167028862bE2a173976CA11", // TODO - 'Multicall3.sol' contract address
  },
  [SupportedChainId.BSC_TESTNET]: {
    name: "BSC",
    chainId: SupportedChainId.BSC_TESTNET,
    icon: PegoIcon,
    symbol: "tBNB",
    weth: "0xae13d989daC2f0dEbFf460aC112a837C89BAa7cd", // TODO - Wrapped PDA (WPDA) contract address
    scan: "https://roacscan.com",
    rpc: "https://node.rocaggregationchn.com",
    multicall: "0xcA11bde05977b3631167028862bE2a173976CA11", // TODO - 'Multicall3.sol' contract address
  },
};
const _chainId: SupportedChainId =
  import.meta.env.VITE_ENV == "dev"
    ? import.meta.env.VITE_TESTNET_CHAIN_ID
    : import.meta.env.VITE_MAINNET_CHAIN_ID;
export const chainInfo = _chainList[_chainId];
