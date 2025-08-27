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

interface UserStatusEvent {
  type: "userStatus";
  user: string;
  isOnline: boolean;
}

interface UsersListEvent {
  type: "users_list";
  users: string[];
}

const wss = new WebSocketServer({ port: 8080 });
const connectedUsers = new Map<any, string>();

const broadcastUsersList = () => {
  const users = Array.from(connectedUsers.values());
  const usersListEvent: UsersListEvent = {
    type: "users_list",
    users: users,
  };

  console.log("Broadcasting users list:", users);

  wss.clients.forEach((client) => {
    if (client.readyState === client.OPEN) {
      client.send(JSON.stringify(usersListEvent));
    }
  });
};

wss.on("connection", (ws) => {
  console.log("Cliente conectado");

  ws.on("message", (data) => {
    try {
      const parsed = JSON.parse(data.toString());

      if (parsed.type === "userStatus" && parsed.user) {
        // Usuario se une o cambia estado
        connectedUsers.set(ws, parsed.user);
        console.log(
          `Usuario ${parsed.user} cambió estado: ${
            parsed.isOnline ? "online" : "offline"
          }`
        );

        // Enviar lista actualizada a todos
        broadcastUsersList();
      } else {
        // Relay del mensaje a todos los clientes conectados
        wss.clients.forEach((client) => {
          if (client.readyState === client.OPEN) {
            client.send(JSON.stringify(parsed));
          }
        });
      }
    } catch (error) {
      console.error("Error procesando mensaje:", error);
    }
  });

  ws.on("close", () => {
    const user = connectedUsers.get(ws);
    if (user) {
      console.log(`Usuario ${user} desconectado`);
      connectedUsers.delete(ws);

      // Enviar lista actualizada después de remover usuario
      broadcastUsersList();
    }
    console.log("Cliente desconectado");
  });
});

console.log("🚀 Servidor WebSocket ejecutándose en ws://localhost:8080");

export type { Message, TypingEvent, UserStatusEvent, UsersListEvent };
