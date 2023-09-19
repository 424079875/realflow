const env = import.meta.env.VITE_ENV;
const mainnetScan = import.meta.env.VITE_SCAN_BASE_URL;
const testnetScan = import.meta.env.VITE_SCAN_TESTNET_BASE_URL;
const fetchEnvScan = () => {
  return env === "prod" ? mainnetScan : testnetScan;
};

export default fetchEnvScan;
