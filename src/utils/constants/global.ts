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
    weth: "0x94274b1Ed6E1BDe55fa631f502Aa18512Aa3007b",
    scan: "https://scan.pego.network",
    rpc: "https://pegorpc.com",
    multicall: "",
  },
  "123456": {
    name: "PEGO Testnet",
    chainId: 123456,
    icon: PegoIcon,
    symbol: "PG",
    weth: "0x94274b1Ed6E1BDe55fa631f502Aa18512Aa3007b",
    scan: "https://scan.pegotest.net",
    rpc: "https://rpc.pegotest.net",
    multicall: "0x1d5B295faa71eD5cfe68805D4FDDA4C2dD3c0EC3",
  },
};

export const scanBaseUrl = {
  "20201022": "https://scan.pego.network",
  "123456": "https://scan.pegotest.net",
};
