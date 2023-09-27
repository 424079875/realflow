import {EthereumIcon, PegoIcon} from "./assets";

export const chainInfo = {
  "1": {
    name: "Ethereum",
    chainId: 1,
    icon: EthereumIcon,
    symbol: "ETH",
    weth: "",
    scan: "",
  },
  "5": {
    name: "Goerli",
    chainId: 5,
    icon: EthereumIcon,
    symbol: "ETH",
    weth: "",
    scan: "",
  },
  "20201022": {
    name: "PEGO Mainnet",
    chainId: 20201022,
    icon: PegoIcon,
    symbol: "PG",
    weth: "0x0cF4071940782b640d0b595Cb17bDf3E90869d70", // TODO - Wrapped PG (WPG) contract address
    scan: "https://scan.pego.network",
    rpc: "https://pegorpc.com",
    multicall: "", // TODO - 'Multicall3.sol' contract address
  },
  "123456": {
    name: "PEGO Testnet",
    chainId: 123456,
    icon: PegoIcon,
    symbol: "PG",
    weth: "0x94274b1Ed6E1BDe55fa631f502Aa18512Aa3007b", // TODO - Wrapped PG (WPG) contract address
    scan: "https://scan.pegotest.net",
    rpc: "https://rpc.pegotest.net",
    multicall: "0xB90380Df735A668c7b74e1591c824A7AF05d615A", // TODO - 'Multicall3.sol' contract address
  },
};

export const scanBaseUrl = {
  "20201022": "https://scan.pego.network",
  "123456": "https://scan.pegotest.net",
};
