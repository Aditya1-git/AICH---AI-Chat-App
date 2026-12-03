import { useEffect, useState } from "react";
import { Users } from "lucide-react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import SidebarSkeleton from "./skeletons/SidebarSkeleton";
import Avatar from "./Avatar";

const Sidebar = () => {
  const { getUsers, users, selectedUser, setSelectedUser, isUsersLoading } = useChatStore();
  const { onlineUsers, authUser } = useAuthStore();
  const [showOnlineOnly, setShowOnlineOnly] = useState(false);

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  const otherOnlineCount = onlineUsers.filter((id) => id !== authUser?._id).length;

  const filteredUsers = showOnlineOnly
    ? users.filter((user) => onlineUsers.includes(user._id))
    : users;

  if (isUsersLoading) return <SidebarSkeleton />;

  return (
    <aside className="h-full w-20 lg:w-72 border-r border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black flex flex-col shrink-0">
      <div className="border-b border-neutral-200 dark:border-neutral-800 px-4 py-3.5">
        <div className="flex items-center justify-center lg:justify-start gap-2">
          <Users className="size-5 text-black dark:text-white" />
          <span className="font-medium text-sm text-black dark:text-white hidden lg:block">
            Contacts
          </span>
        </div>

        <div className="mt-3 hidden lg:flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
          <label className="cursor-pointer flex items-center gap-2 select-none">
            <input
              type="checkbox"
              checked={showOnlineOnly}
              onChange={(e) => setShowOnlineOnly(e.target.checked)}
              className="accent-black dark:accent-white size-3.5 rounded"
            />
            <span className="text-neutral-700 dark:text-neutral-300">Online only</span>
          </label>
          <span>{otherOnlineCount} online</span>
        </div>
      </div>

      <div className="overflow-y-auto flex-1 py-2">
        {filteredUsers.map((user) => {
          const isOnline = onlineUsers.includes(user._id);
          const isSelected = selectedUser?._id === user._id;

          return (
            <button
              key={user._id}
              type="button"
              onClick={() => setSelectedUser(user)}
              className={`w-full px-3 py-2.5 flex items-center justify-center lg:justify-start gap-3 transition-colors cursor-pointer ${
                isSelected
                  ? "bg-neutral-100 dark:bg-neutral-900"
                  : "hover:bg-neutral-50 dark:hover:bg-neutral-950"
              }`}
            >
              <Avatar src={user.profilePic} name={user.fullName} size="md" online={isOnline} />

              <div className="hidden lg:block text-left min-w-0 flex-1">
                <div
                  className={`text-sm truncate ${
                    isSelected
                      ? "font-semibold text-black dark:text-white"
                      : "font-medium text-neutral-800 dark:text-neutral-200"
                  }`}
                >
                  {user.fullName}
                </div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400">
                  {isOnline ? "Online" : "Offline"}
                </div>
              </div>
            </button>
          );
        })}

        {filteredUsers.length === 0 && (
          <div className="text-center text-xs text-neutral-500 dark:text-neutral-400 py-6 px-2">
            No contacts found
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
