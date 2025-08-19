import { useChatStore } from "./store/chat";
import { Chat } from "./components/Chat";
import { Login } from "./components/Login";
import { useTheme } from "./hooks/useTheme";
import { useEffect } from "react";

function App() {
  const { user } = useChatStore();
  const { isDark } = useTheme();

  useEffect(() => {
    if (isDark) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [isDark]);
  return <div className="App">{user ? <Chat /> : <Login />}</div>;
}

export default App;
