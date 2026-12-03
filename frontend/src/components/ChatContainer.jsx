import { useEffect, useRef } from "react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import { formateMessageTime } from "../lib/utils";
import ChatHeader from "./ChatHeader";
import MessageInput from "./MessageInput";
import MessageSkeleton from "./skeletons/MessageSkeleton";
import Avatar from "./Avatar";

const ChatContainer = () => {
  const {
    messages,
    getMessages,
    refreshMessages,
    isMessagesLoading,
    selectedUser,
    subscribeToMessages,
    unsubscribeToMessages,
  } = useChatStore();

  const { authUser, socket } = useAuthStore();
  const bottomRef = useRef(null);

  useEffect(() => {
    if (!selectedUser?._id) return;

    getMessages(selectedUser._id);
    subscribeToMessages();

    return () => unsubscribeToMessages();
  }, [selectedUser?._id, getMessages, subscribeToMessages, unsubscribeToMessages]);

  useEffect(() => {
    if (!selectedUser?._id || socket) return;

    const intervalId = setInterval(() => {
      refreshMessages(selectedUser._id);
    }, 4000);

    return () => clearInterval(intervalId);
  }, [selectedUser?._id, socket, refreshMessages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, selectedUser?._id]);

  if (isMessagesLoading) {
    return (
      <div className="flex h-full min-h-0 w-full flex-col bg-white dark:bg-black">
        <ChatHeader />
        <div className="flex-1 min-h-0 overflow-y-auto">
          <MessageSkeleton />
        </div>
        <MessageInput />
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 w-full flex-col bg-white dark:bg-black">
      <ChatHeader />

      <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-sm text-neutral-400 dark:text-neutral-500 py-10">
            No messages yet. Say hello.
          </div>
        )}

        {messages.map((message) => {
          const isMine = message.senderId === authUser._id;

          return (
            <div
              key={message._id}
              className={`flex items-end gap-2 ${isMine ? "justify-end" : "justify-start"}`}
            >
              {!isMine && (
                <Avatar
                  src={selectedUser?.profilePic}
                  name={selectedUser?.fullName}
                  size="sm"
                />
              )}

              <div className={`max-w-[75%] flex flex-col ${isMine ? "items-end" : "items-start"}`}>
                <div
                  className={`rounded-lg px-3.5 py-2 text-sm break-words ${
                    isMine
                      ? "bg-black text-white dark:bg-white dark:text-black"
                      : "bg-neutral-100 text-neutral-900 border border-neutral-200 dark:bg-neutral-900 dark:text-neutral-100 dark:border-neutral-800"
                  }`}
                >
                  {message.image && (
                    <img
                      src={message.image}
                      alt="attachment"
                      className="max-w-[240px] sm:max-w-[300px] rounded-md mb-2"
                    />
                  )}
                  {message.text && <p className="whitespace-pre-wrap">{message.text}</p>}
                </div>

                <span className="text-[11px] text-neutral-400 dark:text-neutral-500 mt-1 px-0.5">
                  {formateMessageTime(message.createdAt)}
                </span>
              </div>

              {isMine && (
                <Avatar
                  src={authUser?.profilePic}
                  name={authUser?.fullName}
                  size="sm"
                />
              )}
            </div>
          );
        })}

        <div ref={bottomRef} />
      </div>

      <MessageInput />
    </div>
  );
};

export default ChatContainer;
