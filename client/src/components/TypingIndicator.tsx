import { motion } from "motion/react";

interface TypingIndicatorProps {
  users: string[];
  isDark: boolean;
}

export const TypingIndicator = ({
  users,
  isDark = false,
}: TypingIndicatorProps) => {
  if (users.length === 0) return null;

  const text =
    users.length === 1
      ? `${users[0]} está escribiendo...`
      : `${users.slice(0, -1).join(", ")} y ${users[users.length - 1]} están escribiendo...`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={`flex items-center gap-2 px-4 py-2 text-sm ${
        isDark ? "text-gray-400" : "text-gray-500"
      }`}
    >
      <div className="flex gap-1">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className={`w-2 h-2 rounded-full ${
              isDark ? "bg-gray-500" : "bg-gray-400"
            }`}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>
      <span>{text}</span>
    </motion.div>
  );
};
