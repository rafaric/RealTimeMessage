import { useState } from "react";
import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { useChatStore } from "../store/chat";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export const Login = () => {
  const [username, setUsername] = useState("");
  const { setUser } = useChatStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      setUser(username.trim());
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md"
      >
        <div className="text-center mb-8">
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            className="inline-block mb-4"
          >
            <MessageCircle className="w-16 h-16 text-blue-500" />
          </motion.div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            💬 RealTime Chat
          </h1>
          <p className="text-gray-600">
            Únete a la conversación en tiempo real
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tu nombre de usuario
            </label>
            <Input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Ingresa tu nombre..."
              className="w-full"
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
