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

interface UserJoinEvent {
  type: "user_join";
  user: string;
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

      if (parsed.type === "user_join") {
        // Usuario se une al chat
        const userJoinEvent = parsed as UserJoinEvent;
        connectedUsers.set(ws, userJoinEvent.user);
        console.log(`Usuario ${userJoinEvent.user} se unió`);
        broadcastUsersList();
      } else {
        // Mensaje normal
        const message: Message = parsed;

        // Relay del mensaje a todos los clientes conectados
        wss.clients.forEach((client) => {
          if (client.readyState === client.OPEN) {
            client.send(JSON.stringify(message));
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
      broadcastUsersList();
    }
  });
});

console.log("🚀 Servidor WebSocket ejecutándose en ws://localhost:8080");

export type { Message, TypingEvent, UserJoinEvent, UsersListEvent };
