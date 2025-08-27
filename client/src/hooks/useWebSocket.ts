import { useEffect, useRef } from "react";
import { useChatStore } from "../store/chat";

const WS_URL = import.meta.env.VITE_WS_URL || "ws://localhost:8080";

export const useWebSocket = () => {
  const {
    setWebSocket,
    setConnected,
    addMessage,
    updateTyping,
    user,
    isOnline,
    setConnectedUsers,
  } = useChatStore();

  const wsRef = useRef<WebSocket | null>(null);
  const isConnectedRef = useRef(false);

  useEffect(() => {
    if (!user) return;

    // Evitar múltiples conexiones
    if (
      wsRef.current?.readyState === WebSocket.CONNECTING ||
      wsRef.current?.readyState === WebSocket.OPEN
    ) {
      return;
    }

    console.log("Conectando usuario:", user);
    const ws = new WebSocket(WS_URL);
    wsRef.current = ws;

    ws.onopen = () => {
      console.log("Conectado:", user);
      isConnectedRef.current = true;
      setConnected(true);
      setWebSocket(ws);

      // Enviar estado inicial
      ws.send(
        JSON.stringify({
          type: "userStatus",
          user,
          isOnline: true,
        })
      );
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log("Recibido:", data);

      if (data.type === "users_list") {
        setConnectedUsers(data.users); // ← Agregar esto
      } else if (data.type === "typing") {
        updateTyping(data.user, data.isTyping);
      } else {
        addMessage(data);
      }
    };

    ws.onclose = () => {
      console.log("Desconectado:", user);
      isConnectedRef.current = false;
      setConnected(false);
      setWebSocket(null);
      wsRef.current = null;
    };

    ws.onerror = (error) => {
      console.error("Error WebSocket:", error);
    };

    return () => {
      if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
        wsRef.current.close();
      }
      wsRef.current = null;
      isConnectedRef.current = false;
    };
  }, [user, setConnectedUsers]);

  // Cambios de estado online/offline
  useEffect(() => {
    if (
      wsRef.current?.readyState === WebSocket.OPEN &&
      user &&
      isConnectedRef.current
    ) {
      wsRef.current.send(
        JSON.stringify({
          type: "userStatus",
          user,
          isOnline,
        })
      );
    }
  }, [isOnline]);
};
