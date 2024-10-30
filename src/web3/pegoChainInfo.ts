import {Chain} from "@rainbow-me/rainbowkit";
export const pegoTestnetChain: Chain = {
  id: 123456,
  name: "PEGO Testnet",
  network: "PEGO Testnet",
  // iconUrl: '	https://pioneer.etmscan.network/images/ETMP-1b80e103d94f4abdaa25463dc0d9702f.svg?vsn=d',
  iconBackground: "#000",
  nativeCurrency: {
    name: "PG",
    symbol: "PG",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ["https://rpc.pegotest.net"],
      webSocket: undefined,
    },
    public: {
      http: ["https://rpc.pegotest.net"],
      webSocket: undefined,
    },
  },
  blockExplorers: {
    default: {name: "pegpScan", url: "https://scan.pegotest.net"},
  },
  testnet: true,
};

export const pegoChain: Chain = {
  id: 20201022,
  name: "PEGO Mainnet",
  network: "PEGO Mainnet",
  // iconUrl: '	https://pioneer.etmscan.network/images/ETMP-1b80e103d94f4abdaa25463dc0d9702f.svg?vsn=d',
  iconBackground: "#000",
  nativeCurrency: {
    name: "PG",
    symbol: "PG",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ["https://pegorpc.com"],
      webSocket: undefined,
    },
    public: {
      http: ["https://pegorpc.com"],
      webSocket: undefined,
    },
  },
  blockExplorers: {
    default: {name: "pegpScan", url: "https://scan.pego.network"},
  },
  testnet: false,
};

export const pandoraTestnetChain: Chain = {
  id: 20240727,
  name: "Pandora Testnet",
  network: "Pandora Testnet",
  // iconUrl: '	https://pioneer.etmscan.network/images/ETMP-1b80e103d94f4abdaa25463dc0d9702f.svg?vsn=d',
  iconBackground: "#000",
  nativeCurrency: {
    name: "PDA",
    symbol: "PDA",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ["https://rpc-testnet.pandorachain.org"],
      webSocket: undefined,
    },
    public: {
      http: ["https://rpc-testnet.pandorachain.org"],
      webSocket: undefined,
    },
  },
  blockExplorers: {
    default: {name: "pdaScan", url: "https://scan-testnet.pandorachain.org"},
  },
  testnet: true,
};

export const pandoraChain: Chain = {
  id: 140705,
  name: "Pandora",
  network: "Pandora",
  // iconUrl: '	https://pioneer.etmscan.network/images/ETMP-1b80e103d94f4abdaa25463dc0d9702f.svg?vsn=d',
  iconBackground: "#000",
  nativeCurrency: {
    name: "PDA",
    symbol: "PDA",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ["https://rpc.pandorachain.org"],
      webSocket: undefined,
    },
    public: {
      http: ["https://rpc.pandorachain.org"],
      webSocket: undefined,
    },
  },
  blockExplorers: {
    default: {name: "Pandora Scan", url: "https://scan.pandorachain.org"},
  },
  testnet: false,
};

export const rocChain: Chain = {
  id: 8567,
  name: "Roc Testnet",
  network: "Roc Testnet",
  // iconUrl: '	https://pioneer.etmscan.network/images/ETMP-1b80e103d94f4abdaa25463dc0d9702f.svg?vsn=d',
  iconBackground: "#000",
  nativeCurrency: {
    name: "Roc",
    symbol: "Roc",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ["https://node.rocaggregationchn.com"],
      webSocket: undefined,
    },
    public: {
      http: ["https://node.rocaggregationchn.com"],
      webSocket: undefined,
    },
  },
  blockExplorers: {
    default: {name: "rocScan", url: "https://roacscan.com"},
  },
  testnet: true,
};
