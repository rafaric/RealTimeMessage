import { useEffect } from "react";
import { useChatStore } from "../store/chat";

const WS_URL = import.meta.env.VITE_WS_URL || "ws://localhost:8080";

export const useWebSocket = () => {
  const {
    setWebSocket,
    setConnected,
    addMessage,
    updateTyping,
    setConnectedUsers,
    user,
  } = useChatStore();

  useEffect(() => {
    const ws = new WebSocket(WS_URL);

    ws.onopen = () => {
      setConnected(true);
      setWebSocket(ws);
      if (user) {
        ws.send(JSON.stringify({ type: "user_join", user }));
      }
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === "users_list") {
          setConnectedUsers(data.users);
        } else if (data.type === "typing") {
          updateTyping(data.user, data.isTyping);
          if (data.isTyping) {
            setTimeout(() => updateTyping(data.user, false), 3000);
          }
        } else {
          addMessage(data);
        }
      } catch (error) {
        console.error("Error parsing message:", error);
      }
    };

    ws.onclose = () => {
      setConnected(false);
      setWebSocket(null);
    };

    ws.onerror = (error) => {
      console.error("WebSocket error:", error);
      setConnected(false);
    };

    return () => {
      ws.close();
    };
  }, [
    setWebSocket,
    setConnected,
    addMessage,
    updateTyping,
    setConnectedUsers,
    user,
  ]);
};
