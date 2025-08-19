import { useTheme } from "@/hooks/useTheme";
import { Users } from "lucide-react";

export default function UserList({
  users,
  currentUser,
}: {
  users: string[];
  currentUser: string;
}) {
  const { isDark } = useTheme();
  return (
    <div className="p-4">
      <h3
        className={`font-semibold ${isDark ? "text-slate-100" : "text-gray-800"} mb-3 flex items-center gap-2`}
      >
        <Users className="size-4" /> Usuarios conectados ({users.length})
      </h3>
      <div className="space-y-2">
        {users.map((user) => (
          <div
            key={user}
            className={`flex items-center gap-2 p-2 rounded ${user === currentUser ? "bg-blue-100 text-black" : "hover:bg-gray-50"}`}
          >
            <div className="size-2 bg-green-500 rounded-full"></div>
            <span className="text-sm">{user}</span>
            {user === currentUser && (
              <span className="text-xs text-blue-600">(tú)</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
