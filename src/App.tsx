import "./App.css";
import Provides from "@/components/Provides";
import ThemeProvide from "@/components/Provides/ThemeProvide";
import MyRoute from "./router";
function App() {
  return (
    //current use themeProvider can change rainbowkit modal theme
    <ThemeProvide>
      <Provides>
        <MyRoute />
      </Provides>
    </ThemeProvide>
  );
}

export default App;
