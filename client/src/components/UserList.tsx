import { useTheme } from "@/hooks/useTheme";
import type { ConnectedUser } from "@/store/chat";
import { Users } from "lucide-react";

interface UserListProps {
  users: ConnectedUser[];
  currentUser: string;
}

export default function UserList({ users, currentUser }: UserListProps) {
  const { isDark } = useTheme();
  return (
    <div className="p-4">
      <h3
        className={`font-semibold  text-center 2xl:text-left ${isDark ? "text-slate-100" : "text-gray-800"} text-sm mb-3 flex items-center gap-2`}
      >
        <Users className="size-8 lg:size-10 xl:size-4" /> Usuarios conectados (
        {users.length})
      </h3>
      <div className="space-y-2">
        {users.map((user) => (
          <div
            key={user.name}
            className={`flex items-center gap-2 p-2 rounded ${user.name === currentUser ? "bg-blue-100 text-black" : "hover:bg-gray-50"}`}
          >
            <div
              className={`size-2 ${user.isOnline ? "bg-green-500" : "bg-gray-400"} rounded-full`}
            ></div>
            <span className="text-sm">{user.name}</span>
            {user.name === currentUser && (
              <span className="text-xs text-blue-600">(tú)</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
