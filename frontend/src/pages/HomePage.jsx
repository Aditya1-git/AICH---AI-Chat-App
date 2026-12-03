import { useRef } from "react";
import { useChatStore } from "../store/useChatStore";
import { useAiStore } from "../store/useAiStore";

import Sidebar from "../components/Sidebar";
import NoChatSelected from "../components/NoChatSelected";
import ChatContainer from "../components/ChatContainer";
import AiChatContainer from "../components/AiChatContainer";

const HomePage = () => {
  const { selectedUser } = useChatStore();
  const { isAiopen, setAiOpen, aiWidth, setAiWidth } = useAiStore();

  const dragStarted = useRef(false);
  const startPos = useRef(0);
  const startWidthRef = useRef(0);

  const startResize = (e) => {
    e.preventDefault();
    dragStarted.current = false;
    startPos.current = e.clientX;
    startWidthRef.current = isAiopen ? aiWidth : 0;

    const handleMove = (event) => {
      const movement = Math.abs(event.clientX - startPos.current);
      if (movement > 5) {
        dragStarted.current = true;
      }

      const diff = startPos.current - event.clientX;
      const newWidth = startWidthRef.current + diff;

      if (!isAiopen && dragStarted.current && newWidth > 10) {
        setAiOpen(true);
      }

      if (isAiopen && newWidth <= 160) {
        setAiOpen(false);
        handleUp();
        return;
      }

      setAiWidth(Math.max(260, Math.min(640, newWidth)));
    };

    const handleUp = () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", handleUp);

      if (!dragStarted.current) {
        setAiOpen(!isAiopen);
      }
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseup", handleUp);
  };

  return (
    <div className="h-[calc(100vh-3.5rem)] bg-white dark:bg-black flex overflow-hidden">
      <Sidebar />

      {!selectedUser ? (
        <NoChatSelected />
      ) : (
        <div className="flex flex-1 min-w-0 min-h-0 relative">
          <div className="flex-1 min-w-0 min-h-0">
            <ChatContainer />
          </div>

          {isAiopen && (
            <>
              <div
                onMouseDown={startResize}
                title="Drag to resize"
                className="hidden md:block w-1 cursor-ew-resize bg-neutral-200 hover:bg-black dark:bg-neutral-800 dark:hover:bg-white transition-colors shrink-0"
              />
              <div
                className="w-full md:w-[var(--ai-width)] shrink-0 border-l border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black overflow-hidden absolute inset-0 z-20 md:static"
                style={{ "--ai-width": `${aiWidth}px` }}
              >
                <AiChatContainer />
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default HomePage;
