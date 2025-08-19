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

interface ChatState {
  messages: Message[];
  user: string;
  isConnected: boolean;
  isOnline: boolean;
  typingUsers: string[];
  ws: WebSocket | null;
  addMessage: (message: Message) => void;
  setUser: (user: string) => void;
  setConnected: (connected: boolean) => void;
  setOnline: (online: boolean) => void;
  setWebSocket: (ws: WebSocket | null) => void;
  sendMessage: (text: string) => void;
  sendTyping: (isTyping: boolean) => void;
  updateTyping: (user: string, isTyping: boolean) => void;
  logout: () => void;
  connectedUsers: string[];
  setConnectedUsers: (users: string[]) => void;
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

      setConnectedUsers: (users) => set({ connectedUsers: users }),

      addMessage: (message) => {
        set((state) => {
          const newMessages = [...state.messages, message];
          saveMessages(newMessages);
          return { messages: newMessages };
        });
      },

      setUser: (user) => set({ user }),

      setConnected: (connected) => set({ isConnected: connected }),
      setOnline: (online) => set({ isOnline: online }),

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
        set({ user: "", isConnected: false, isOnline: false, ws: null });
      },
    }),
    { name: "chat-user", partialize: (state) => ({ user: state.user }) }
  )
);

export type { Message, TypingEvent };
