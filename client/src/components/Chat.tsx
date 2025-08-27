import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LogOut, Moon, Send, Sun, Users, Wifi, WifiOff } from "lucide-react";
import { useChatStore } from "../store/chat";
import { useWebSocket } from "../hooks/useWebSocket";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { TypingIndicator } from "./TypingIndicator";
import UserList from "./UserList";
import { useTheme } from "@/hooks/useTheme";
import toast, { Toaster } from "react-hot-toast";
import { UserJoinToast } from "./UserJoinToast";

export const Chat = () => {
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout>(null);
  const [showSidebar, setShowSidebar] = useState<boolean>(false);

  const {
    messages,
    user,
    isConnected,
    sendMessage,
    isOnline,
    setOnline,
    logout,
    typingUsers,
    sendTyping,
    connectedUsers,
  } = useChatStore();
  const { isDark, toggleTheme } = useTheme();

  useWebSocket();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  //Logica de Toast
  const prevUsersRef = useRef<string[]>([]);
  useEffect(() => {
    const currentUserNames = connectedUsers.map((u) => u.name);
    const newUsers = currentUserNames.filter(
      (userName) =>
        !prevUsersRef.current.includes(userName) && userName !== user
    );
    //Mostramos el Toast ante un nuevo usuario
    // Cambiar el toast para no usar duration (lo maneja el componente):
    newUsers.forEach((newUser) => {
      toast.custom(
        (t) => (
          <UserJoinToast
            username={newUser}
            isDark={isDark}
            toastId={t.id}
            duration={7000}
          />
        ),
        {
          duration: Infinity, // ← Infinito, el componente maneja el cierre
          position: window.innerWidth < 768 ? "top-center" : "bottom-right",
          style: {
            background: isDark ? "#333" : "#fff",
            color: isDark ? "#fff" : "#333",
          },
        }
      );
    });

    prevUsersRef.current = currentUserNames;
  }, [connectedUsers, user]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, typingUsers]);

  const handleSend = () => {
    if (inputValue.trim()) {
      sendMessage(inputValue);
      setInputValue("");
      sendTyping(false);
    }
  };
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    if (e.target.value.trim() && isConnected && isOnline) {
      sendTyping(true);
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
      typingTimeoutRef.current = setTimeout(() => {
        sendTyping(false);
      }, 2000);
    } else {
      sendTyping(false);
    }
  };
  const handleShowSidebar = () => {
    setShowSidebar((estate) => !estate);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };
  const toggleOnline = () => {
    setOnline(!isOnline);
  };
  const otherTypingUsers = typingUsers.filter((u) => u !== user);

  return (
    <div
      className={`flex h-screen ${
        isDark
          ? "bg-gradient-to-br from-gray-900 to-gray-800"
          : "bg-gradient-to-br from-blue-200 to-indigo-200"
      }`}
    >
      {/* Panel Lateral de usuarios */}
      <div
        className={`fixed h-screen z-50 w-40 ${showSidebar ? " transition-transform duration-300" : "-translate-x-64 lg:translate-x-0 transition-transform duration-300"} xl:w-40 2xl:w-64 border-r shadow ${
          isDark
            ? "bg-gradient-to-br from-gray-900 to-gray-800"
            : "bg-gradient-to-br from-blue-50 to-indigo-100"
        }`}
      >
        {/* Lista de Usuarios */}
        <UserList users={connectedUsers} currentUser={user} />
      </div>
      <div
        className={`flex-1 flex flex-col ${
          isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
        }`}
      >
        {/* Header */}
        <div
          className={`shadow-sm border-b p-4 ${
            isDark
              ? "bg-gray-800 border-gray-700"
              : "bg-slate-100 border-gray-200"
          }`}
        >
          <div className="flex flex-col gap-4 lg:gap-0 lg:flex-row items-center justify-between max-w-4xl mx-auto">
            <h1
              className={`!text-xl lg:!text-2xl font-bold ${
                isDark ? "text-white" : "text-gray-800"
              }`}
            >
              💬 RealTime Chat
            </h1>
            <div className="flex items-center flex-1 justify-end gap-2">
              <div
                className={`w-3 h-3 rounded-full ${isConnected && isOnline ? "bg-green-500" : "bg-red-500"}`}
              />
              <span
                className={`text-sm ${
                  isDark ? "text-gray-300" : "text-gray-600"
                }`}
              >
                {isConnected && isOnline ? "Conectado" : "Desconectado"}
              </span>
              <Users
                className={`size-4 ${
                  isDark ? "text-gray-400" : "text-gray-500"
                }`}
                onClick={handleShowSidebar}
              />
            </div>
            <div className="flex items-center gap-2 px-2 ">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleTheme}
                className="flex items-center gap-2 text-white hover:text-black"
              >
                {isDark ? (
                  <Sun className="size-4" />
                ) : (
                  <Moon className="size-4" />
                )}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleOnline}
                className="flex items-center gap-2 text-white hover:bg-amber-100 hover:text-black"
              >
                {isOnline ? (
                  <WifiOff className="size-4" />
                ) : (
                  <Wifi className="size-4" />
                )}
                {isOnline ? "Offline" : "Online"}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={logout}
                className="flex items-center gap-2 text-red-600 hover:text-red-700"
              >
                <LogOut className="size-4" />
                Salir
              </Button>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4">
          <Toaster />
          <div className="max-w-4xl mx-auto space-y-4">
            <AnimatePresence>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{
                    duration: 0.8,
                    ease: "easeOut",
                    type: "spring",
                    stiffness: 100,
                  }}
                  className={`flex ${message.user === user ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg relative ${
                      message.user === user
                        ? `${message.offline ? "bg-gray-400" : "bg-blue-500"} text-white`
                        : "bg-green-200/80 text-gray-800 shadow-sm"
                    }`}
                  >
                    {message.user !== user && (
                      <div
                        className={`text-xs font-medium mb-1 ${
                          isDark ? "text-gray-800" : "text-gray-700"
                        }`}
                      >
                        {message.user}
                      </div>
                    )}
                    <div>{message.text}</div>
                    <div
                      className={`text-xs mt-1 ${
                        message.user === user
                          ? "text-blue-100"
                          : isDark
                            ? "text-gray-700"
                            : "text-gray-600"
                      }`}
                    >
                      {new Date(message.timestamp).toLocaleTimeString()}
                      {message.offline && (
                        <span className="text-xs opacity-75">📴</span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            <AnimatePresence>
              <TypingIndicator users={otherTypingUsers} isDark={isDark} />
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input */}
        <div
          className={`border-t p-4 ${
            isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
          }`}
        >
          <div className="max-w-4xl mx-auto flex gap-2">
            <Input
              value={inputValue}
              onChange={handleInputChange}
              onKeyDown={handleKeyPress}
              placeholder={
                isOnline ? "Escribe tu mensaje..." : "Mensaje offline..."
              }
              disabled={!isConnected || !user}
              className={`flex-1 ${
                isDark
                  ? "bg-gray-700 border-gray-600 text-white placeholder:text-gray-400"
                  : ""
              }`}
            />
            <Button
              onClick={handleSend}
              disabled={!user || !inputValue.trim()}
              variant={isOnline ? "default" : "outline"}
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
