import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Message {
  id: string;
  user: string;
  text: string;
  timestamp: number;
  offline?: boolean;
}
interface TypingEvent {
  type: "typing";
  user: string;
  isTyping: boolean;
}
interface UserStatusEvent {
  type: "userStatus";
  user: string;
  isOnline: boolean;
}
interface ConnectedUser {
  name: string;
  isOnline: boolean;
}
interface UserDisconnectEvent {
  type: "userDisconnect";
  user: string;
}

interface ChatState {
  messages: Message[];
  user: string;
  isConnected: boolean;
  isOnline: boolean;
  typingUsers: string[];
  connectedUsers: ConnectedUser[];
  ws: WebSocket | null;
  addMessage: (message: Message) => void;
  setUser: (user: string) => void;
  setConnected: (connected: boolean) => void;
  setConnectedUsers: (users: string[]) => void;
  setOnline: (online: boolean) => void;
  setWebSocket: (ws: WebSocket | null) => void;
  sendMessage: (text: string) => void;
  sendTyping: (isTyping: boolean) => void;
  updateTyping: (user: string, isTyping: boolean) => void;
  logout: () => void;
}

const loadMessages = (): Message[] => {
  try {
    const saved = localStorage.getItem("chatMessages");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};
const saveMessages = (messages: Message[]) => {
  localStorage.setItem("chatMessages", JSON.stringify(messages));
};

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      messages: loadMessages(),
      user: "",
      isConnected: false,
      isOnline: true,
      typingUsers: [],
      ws: null,
      connectedUsers: [],

      setConnected: (connected) => set({ isConnected: connected }),

      addMessage: (message) => {
        set((state) => {
          const newMessages = [...state.messages, message];
          saveMessages(newMessages);
          return { messages: newMessages };
        });
      },

      setUser: (user) => set({ user }),

      setConnectedUsers: (users: string[]) => {
        const connectedUsers = users.map((user) => ({
          name: user,
          isOnline: true,
        }));
        set({ connectedUsers });
      },

      setOnline: (online) => {
        set({ isOnline: online });
        const { ws, user } = get();
        if (ws && user) {
          const statusEvent: UserStatusEvent = {
            type: "userStatus",
            user,
            isOnline: online,
          };
          ws.send(JSON.stringify(statusEvent));
        }
      },

      setWebSocket: (ws) => set({ ws }),

      sendMessage: (text) => {
        const { ws, user, isConnected, isOnline } = get();
        if (user && text.trim()) {
          const message: Message = {
            id: Date.now().toString(),
            user,
            text: text.trim(),
            timestamp: Date.now(),
            offline: !isConnected || !isOnline,
          };
          if (ws && isConnected && isOnline) {
            ws.send(JSON.stringify(message));
          } else {
            get().addMessage(message);
          }
        }
      },
      sendTyping: (isTyping: boolean) => {
        const { ws, user, isConnected, isOnline } = get();
        if (ws && user && isConnected && isOnline) {
          const typingEvent: TypingEvent = {
            type: "typing",
            user,
            isTyping,
          };
          ws.send(JSON.stringify(typingEvent));
        }
      },
      updateTyping: (user: string, isTyping: boolean) => {
        set((state) => {
          const filtered = state.typingUsers.filter((u) => u !== user);
          return {
            typingUsers: isTyping ? [...filtered, user] : filtered,
          };
        });
      },

      logout: () => {
        const { ws } = get();
        if (ws) ws.close();
        set({
          user: "",
          isConnected: false,
          isOnline: false,
          ws: null,
          connectedUsers: [],
        });
      },
    }),
    { name: "chat-user", partialize: (state) => ({ user: state.user }) }
  )
);

export type {
  Message,
  TypingEvent,
  UserStatusEvent,
  ConnectedUser,
  UserDisconnectEvent,
};
