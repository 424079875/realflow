# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## NPM Commands

To install project dependencies, run `npm i`.

To bring up localhost site, run `npm run dev`.

For project deployment, execute `npm run build` and a folder name `dist` will be generated to deploy to server.

## Environment Setup

- Open `.env` file and provide value accordingly.

```
VITE_ENV="" # TODO - 'dev' for testnet, 'prod' for mainnet
VITE_PINATA_URL="" # TODO - gateway of Pinata account
VITE_PINATA_API_KEY="" # TODO - get it from https://www.pinata.cloud/
VITE_PINATA_API_SECRET="" # TODO - get it from https://www.pinata.cloud/
VITE_IFRAMELY_API_KEY="" # TODO - get it from https://iframely.com/
VITE_FACTORY_TESTNET_ADDRESS="" # TODO - 'GovernorFactory.sol' contract address in Testnet
VITE_FACTORY_MAINNET_ADDRESS="" # TODO - 'GovernorFactory.sol' contract address in Mainnet
VITE_PAY_TESTNET_TONE="" # NOT IN USED
VITE_PAY_MAINNET_TONE="" # NOT IN USED
VITE_SCAN_TESTNET_BASE_URL="" # TODO - Testnet blockchain explorer api base url
VITE_SCAN_BASE_URL="" # TODO - Mainnet blockchain explorer api base url
VITE_STRATEGY_ADDRESS="" # TODO - 'BalanceOfStrategy.sol' contract address
VITE_MIN_DURATION= # TODO - Follow MIN_VOTING_PERIOD of 'Governor.sol'
VITE_MAX_DURATION= # TODO - Follow MAX_VOTING_PERIOD of 'Governor.sol'
VITE_GRAPH_BASE_URL="" # TODO - Graph url
VITE_MIN_THRESHOLD= # TODO - Min vote to create a proposal
VITE_MIN_QUORUM= # TODO - Min vote to pass a proposal
VITE_MIN_TIMELOCK_SECOND= # TODO - Follow MINIMUM_DELAY of 'Timelock.sol'
VITE_MAX_TIMELOCK_SECOND= # TODO - Follow MAXIMUM_DELAY of 'Timelock.sol'
VITE_GRACE_DAY= # TODO - Follow GRACE_PERIOD of 'Timelock.sol'
VITE_GRACE_HOUR= # TODO - Follow GRACE_PERIOD of 'Timelock.sol'
VITE_GRACE_MINUTE= # TODO - Follow GRACE_PERIOD of 'Timelock.sol'
VITE_SIGN_DATA="Welcome to SN! Click to sign in and accept the SN Terms of Service and Privacy Policy This request will not trigger a blockchain transaction or cost any gas fees."
VITE_TESTNET_CHAIN_ID="20240727" # TODO - Testnet Chain Id
VITE_MAINNET_CHAIN_ID="140705" # TODO - Mainnet Chain Id
VITE_TESTNET_BASE_URL="http://52.77.129.217:8200/api/v1/" # TODO - testnet api
VITE_MAINNET_BASE_URL="http://52.77.129.217:8200/api/v1/" # TODO - mainnet api
```

- Go to file `src/utils/constants/global.ts`, under `chainInfo` search for related chain and provide value accordingly.

```
# For Pego Mainnet,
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

# For Pego Testnet,
"123456": {
   name: "PEGO Testnet",
   chainId: 123456,
   icon: PegoIcon,
   symbol: "PG",
   weth: "0x94274b1Ed6E1BDe55fa631f502Aa18512Aa3007b", // TODO - Wrapped PG (WPG) contract address
   scan: "https://scan.pegotest.net",
   rpc: "https://rpc.pegotest.net",
   multicall: "0x2e56eF8CB10b059D02c5Ac167d3c038d87fE26Cc", // TODO - 'Multicall3.sol' contract address
},
```

- Go to `src/web3/wagimConfig.ts`, provide a projectId from cloud.walletconnect.com

```
const {connectors} = getDefaultWallets({
  appName: "Snappoll",
  projectId: "<WALLET_CONNECT_PROJECT_ID>", // TODO - relavant projectId in cloud.walletconnect.com
  chains,
});
```

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
   parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    project: ['./tsconfig.json', './tsconfig.node.json'],
    tsconfigRootDir: __dirname,
   },
```

- Replace `plugin:@typescript-eslint/recommended` to `plugin:@typescript-eslint/recommended-type-checked` or `plugin:@typescript-eslint/strict-type-checked`
- Optionally add `plugin:@typescript-eslint/stylistic-type-checked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and add `plugin:react/recommended` & `plugin:react/jsx-runtime` to the `extends` list
