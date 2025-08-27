// components/UserJoinToast.tsx
import { UserCheck, X } from "lucide-react";
import toast from "react-hot-toast";
import { useRef, useEffect } from "react";

interface UserJoinToastProps {
  username: string;
  isDark?: boolean;
  toastId: string;
  duration?: number;
}

export const UserJoinToast = ({
  username,
  isDark = false,
  toastId,
  duration = 700000,
}: UserJoinToastProps) => {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isHoveredRef = useRef(false);

  const handleClose = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    toast.dismiss(toastId);
  };

  const startTimer = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      if (!isHoveredRef.current) {
        toast.dismiss(toastId);
      }
    }, duration);
  };

  const handleMouseEnter = () => {
    isHoveredRef.current = true;
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
    startTimer();
  };

  useEffect(() => {
    startTimer();
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div
      className={`flex rounded-lg items-center justify-between gap-3 p-3 min-w-[280px] relative bg-gradient-to-r ${!isDark ? "from-blue-300 to-gray-400" : "from-blue-800 to-gray-600"}  shadow-2xl`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="flex items-center gap-3 h-20">
        <div
          className={`p-2 rounded-full ${isDark ? "bg-green-600" : "bg-green-100"}`}
        >
          <UserCheck
            className={`w-4 h-4 ${isDark ? "text-white" : "text-green-600"}`}
          />
        </div>
        <div className="flex flex-col select-none">
          <span className="font-medium text-sm">{username} se unió</span>
          <span
            className={`text-xs ${isDark ? "text-gray-300" : "text-gray-600"}`}
          >
            ¡Dale la bienvenida! 👋
          </span>
        </div>
      </div>

      <button
        onClick={handleClose}
        className={`!p-1 absolute top-2 right-2 rounded-full cursor-pointer hover:bg-opacity-20 transition-colors ${
          isDark ? "hover:bg-white" : "hover:bg-gray-500"
        }`}
      >
        <X className={`size-3 ${isDark ? "text-gray-300" : "text-gray-500"}`} />
      </button>
    </div>
  );
};
