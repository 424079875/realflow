import {Toaster} from "react-hot-toast";
import Provides from "@/components/Provides";
import ThemeProvide from "@/components/Provides/ThemeProvide";
import MyRoute from "./router";
import "./App.css";
import {ConfigProvider} from "antd";
import zhCN from "antd/locale/zh_CN";
import zhHK from "antd/locale/zh_HK";
import enUS from "antd/locale/en_US";
import {useTranslation} from "react-i18next";
function App() {
  const {i18n} = useTranslation();
  const currentLang = i18n.language as "zh-CN" | "zh-HK" | "en"; // 返回如 "en", "zh-CN"
  const locale = {
    en: enUS,
    "zh-CN": zhCN,
    "zh-HK": zhHK,
  };
  return (
    //current use themeProvider can change rainbowkit modal theme
    <ConfigProvider
      locale={locale[currentLang]}
      theme={{
        token: {
          borderRadius: 6,
        },
        components: {
          Input: {},
        },
      }}
    >
      <ThemeProvide>
        <Provides>
          <MyRoute />
          <Toaster />
        </Provides>
      </ThemeProvide>
    </ConfigProvider>
  );
}

export default App;
