import { Bot, X } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";
import { useAiStore } from "../store/useAiStore";
import Avatar from "./Avatar";

const ChatHeader = () => {
  const { selectedUser, setSelectedUser } = useChatStore();
  const { onlineUsers } = useAuthStore();
  const { isAiopen, setAiOpen } = useAiStore();

  const isOnline = onlineUsers.includes(selectedUser._id);

  return (
    <div className="h-14 px-4 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black flex items-center justify-between shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        <Avatar
          src={selectedUser.profilePic}
          name={selectedUser.fullName}
          size="md"
          online={isOnline}
        />

        <div className="min-w-0">
          <h3 className="text-sm font-medium text-black dark:text-white truncate">
            {selectedUser.fullName}
          </h3>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            {isOnline ? "Online" : "Offline"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setAiOpen(!isAiopen)}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
            isAiopen
              ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white"
              : "bg-white text-black border-neutral-300 hover:bg-neutral-100 dark:bg-black dark:text-white dark:border-neutral-700 dark:hover:bg-neutral-900"
          }`}
        >
          <Bot className="size-3.5" />
          <span>AI</span>
        </button>

        <button
          type="button"
          onClick={() => setSelectedUser(null)}
          className="p-1.5 rounded-md text-neutral-500 hover:text-black hover:bg-neutral-100 dark:text-neutral-400 dark:hover:text-white dark:hover:bg-neutral-900 transition-colors cursor-pointer"
          title="Close chat"
        >
          <X className="size-4" />
        </button>
      </div>
    </div>
  );
};

export default ChatHeader;
