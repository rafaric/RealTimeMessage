import { useState } from "react";
import { motion } from "motion/react";
import { MessageCircle, Moon, Sun } from "lucide-react";
import { useChatStore } from "../store/chat";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useTheme } from "@/hooks/useTheme";

export const Login = () => {
  const [username, setUsername] = useState("");
  const { setUser } = useChatStore();
  const { isDark, toggleTheme } = useTheme();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      setUser(username.trim());
    }
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-4 ${
        isDark
          ? "bg-gradient-to-br from-gray-900 to-gray-800"
          : "bg-gradient-to-br from-blue-50 to-indigo-100"
      }`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`rounded-lg shadow-xl p-8 w-full max-w-md ${
          isDark ? "bg-gray-800" : "bg-white"
        }`}
      >
        <div className="flex justify-end mb-4">
          <Button variant="ghost" size="sm" onClick={toggleTheme}>
            {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </Button>
        </div>
        <div className="text-center mb-8">
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            className="inline-block mb-4"
          >
            <MessageCircle className="w-16 h-16 text-blue-500" />
          </motion.div>
          <h1
            className={`text-3xl font-bold mb-2 ${
              isDark ? "text-white" : "text-gray-800"
            }`}
          >
            💬 RealTime Chat
          </h1>
          <p className={isDark ? "text-gray-300" : "text-gray-600"}>
            Únete a la conversación en tiempo real
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              className={`block text-sm font-medium mb-2 ${
                isDark ? "text-gray-200" : "text-gray-700"
              }`}
            >
              Tu nombre de usuario
            </label>
            <Input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Ingresa tu nombre..."
              className={`w-full ${
                isDark
                  ? "bg-gray-700 border-gray-600 text-white placeholder:text-gray-400"
                  : ""
              }`}
              autoFocus
            />
          </div>

          <Button type="submit" disabled={!username.trim()} className="w-full">
            Entrar al Chat
          </Button>
        </form>
      </motion.div>
    </div>
  );
};
