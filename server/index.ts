import { WebSocketServer } from "ws";

interface Message {
  id: string;
  user: string;
  text: string;
  timestamp: number;
}
interface TypingEvent {
  type: "typing";
  user: string;
  istyping: boolean;
}

const wss = new WebSocketServer({ port: 8080 });

wss.on("connection", (ws) => {
  console.log("Cliente conectado");

  ws.on("message", (data) => {
    try {
      const message: Message = JSON.parse(data.toString());

      // Relay del mensaje a todos los clientes conectados
      wss.clients.forEach((client) => {
        if (client.readyState === client.OPEN) {
          client.send(JSON.stringify(message));
        }
      });
    } catch (error) {
      console.error("Error procesando mensaje:", error);
    }
  });

  ws.on("close", () => {
    console.log("Cliente desconectado");
  });
});

console.log("🚀 Servidor WebSocket ejecutándose en ws://localhost:8080");

export type { Message, TypingEvent };
