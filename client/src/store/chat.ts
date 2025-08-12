import { create } from 'zustand';

interface Message {
  id: string;
  user: string;
  text: string;
  timestamp: number;
}

interface ChatState {
  messages: Message[];
  user: string;
  isConnected: boolean;
  ws: WebSocket | null;
  addMessage: (message: Message) => void;
  setUser: (user: string) => void;
  setConnected: (connected: boolean) => void;
  setWebSocket: (ws: WebSocket | null) => void;
  sendMessage: (text: string) => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [],
  user: '',
  isConnected: false,
  ws: null,
  
  addMessage: (message) =>
    set((state) => ({ messages: [...state.messages, message] })),
  
  setUser: (user) => set({ user }),
  
  setConnected: (connected) => set({ isConnected: connected }),
  
  setWebSocket: (ws) => set({ ws }),
  
  sendMessage: (text) => {
    const { ws, user } = get();
    if (ws && user && text.trim()) {
      const message: Message = {
        id: Date.now().toString(),
        user,
        text: text.trim(),
        timestamp: Date.now(),
      };
      ws.send(JSON.stringify(message));
    }
  },
}));

export type { Message };