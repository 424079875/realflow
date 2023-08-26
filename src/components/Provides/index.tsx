import {ReactNode, useMemo} from "react";
import {WagmiConfig} from "wagmi";
import {chains, wagmiConfig} from "@/web3/wagimConfig";
import {RainbowKitProvider, darkTheme, lightTheme} from "@rainbow-me/rainbowkit";
import useTheme from "@/Hook/common/useTheme";
const Provides = ({children}: {children: ReactNode}) => {
  const {theme} = useTheme();
  const ModalTheme = useMemo(() => {
    return theme === "light" ? lightTheme() : darkTheme();
  }, [theme]);
  return (
    <WagmiConfig config={wagmiConfig}>
      <RainbowKitProvider theme={ModalTheme} modalSize="compact" chains={chains}>
        {children}
      </RainbowKitProvider>
    </WagmiConfig>
  );
};

export default Provides;
