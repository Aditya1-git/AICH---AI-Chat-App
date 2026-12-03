import { useState, useRef, useEffect } from "react";
import { Bot, Send, CornerDownLeft, X } from "lucide-react";
import { useChatStore } from "../store/useChatStore";
import { useAiStore } from "../store/useAiStore";

const AiChatContainer = () => {
  const [prompt, setPrompt] = useState("");
  const { selectedUser } = useChatStore();
  const {
    messages,
    getAiMessages,
    sendAiMessage,
    isLoading,
    setDraftText,
    setAiOpen,
  } = useAiStore();

  const bottomRef = useRef(null);

  useEffect(() => {
    if (selectedUser?._id) {
      getAiMessages(selectedUser._id);
    }
  }, [selectedUser?._id, getAiMessages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, isLoading]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading || !selectedUser?._id) return;

    const currentPrompt = prompt.trim();
    setPrompt("");

    try {
      await sendAiMessage(selectedUser._id, currentPrompt);
    } catch {
      setPrompt(currentPrompt);
    }
  };

  return (
    <div className="h-full w-full flex flex-col bg-white dark:bg-black overflow-hidden">
      <div className="h-14 px-4 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="size-8 rounded-full border border-neutral-300 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center">
            <Bot className="size-4 text-black dark:text-white" />
          </div>
          <div>
            <h2 className="text-sm font-medium text-black dark:text-white">AI Assistant</h2>
            <p className="text-[11px] text-neutral-500 dark:text-neutral-400">Gemini</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setAiOpen(false)}
          className="p-1.5 rounded-md text-neutral-500 hover:text-black hover:bg-neutral-100 dark:text-neutral-400 dark:hover:text-white dark:hover:bg-neutral-900 transition-colors cursor-pointer"
          title="Close AI panel"
        >
          <X className="size-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0">
        {messages.length === 0 && !isLoading && (
          <div className="text-center text-xs text-neutral-400 dark:text-neutral-500 mt-10 px-4">
            Ask Gemini anything, or type{" "}
            <span className="font-mono text-neutral-600 dark:text-neutral-300">/-</span> in the
            chat box to rewrite or fix grammar.
          </div>
        )}

        {messages.map((message) => {
          const isUser = message.role === "user";

          return (
            <div
              key={message._id}
              className={`flex ${isUser ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-lg px-3 py-2 text-sm break-words ${
                  isUser
                    ? "bg-black text-white dark:bg-white dark:text-black"
                    : "bg-neutral-100 text-neutral-900 border border-neutral-200 dark:bg-neutral-900 dark:text-neutral-100 dark:border-neutral-800"
                }`}
              >
                <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>

                {!isUser && (
                  <button
                    type="button"
                    onClick={() => setDraftText(message.content)}
                    className="mt-2 inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium bg-white text-black border border-neutral-300 hover:bg-neutral-200 dark:bg-black dark:text-white dark:border-neutral-700 dark:hover:bg-neutral-800 rounded transition-colors cursor-pointer"
                    title="Insert into message input"
                  >
                    <CornerDownLeft className="size-3" />
                    <span>Use draft</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-neutral-100 border border-neutral-200 text-neutral-600 dark:bg-neutral-900 dark:border-neutral-800 dark:text-neutral-400 rounded-lg px-3 py-2 text-xs">
              Thinking...
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={handleSubmit}
        className="p-3 border-t border-neutral-200 dark:border-neutral-800 flex gap-2 shrink-0"
      >
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={isLoading ? "Thinking..." : "Ask Gemini..."}
          disabled={isLoading}
          className="flex-1 px-3 py-2 text-sm bg-white dark:bg-black text-black dark:text-white border border-neutral-300 dark:border-neutral-700 rounded-md focus:outline-none focus:border-black dark:focus:border-white placeholder:text-neutral-400 dark:placeholder:text-neutral-600"
        />
        <button
          type="submit"
          disabled={!prompt.trim() || isLoading}
          className="p-2 rounded-md bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 disabled:opacity-40 transition-colors cursor-pointer"
          title="Ask AI"
        >
          <Send className="size-4" />
        </button>
      </form>
    </div>
  );
};

export default AiChatContainer;
