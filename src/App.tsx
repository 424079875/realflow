import {Toaster} from "react-hot-toast";
import Provides from "@/components/Provides";
import ThemeProvide from "@/components/Provides/ThemeProvide";
import MyRoute from "./router";
import "./App.css";

function App() {
  return (
    //current use themeProvider can change rainbowkit modal theme
    <ThemeProvide>
      <Provides>
        <MyRoute />
        <Toaster />
      </Provides>
    </ThemeProvide>
  );
}

export default App;
