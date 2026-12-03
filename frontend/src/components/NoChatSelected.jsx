import { MessageSquare } from "lucide-react";

const NoChatSelected = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 bg-white dark:bg-black">
      <div className="max-w-sm text-center space-y-3">
        <div className="size-12 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 flex items-center justify-center mx-auto">
          <MessageSquare className="size-6 text-black dark:text-white" />
        </div>
        <h2 className="text-lg font-semibold text-black dark:text-white">Welcome to AICH</h2>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          Select a contact from the sidebar to start chatting.
        </p>
      </div>
    </div>
  );
};

export default NoChatSelected;
