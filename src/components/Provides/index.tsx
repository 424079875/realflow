import {ReactNode, useMemo} from "react";
import {WagmiConfig} from "wagmi";
import {chains, wagmiConfig} from "@/web3/wagimConfig";
import {RainbowKitProvider, darkTheme, lightTheme} from "@rainbow-me/rainbowkit";
import useTheme from "@/Hook/common/useTheme";
import {Provider} from "react-redux";
import {store} from "@/store";
const Provides = ({children}: {children: ReactNode}) => {
  const {theme} = useTheme();
  const ModalTheme = useMemo(() => {
    return theme === "light" ? lightTheme() : darkTheme();
  }, [theme]);
  return (
    <Provider store={store}>
      <WagmiConfig config={wagmiConfig}>
        <RainbowKitProvider theme={ModalTheme} modalSize="compact" chains={chains}>
          {children}
        </RainbowKitProvider>
      </WagmiConfig>
    </Provider>
  );
};

export default Provides;
