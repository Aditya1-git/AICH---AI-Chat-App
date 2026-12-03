const MessageSkeleton = () => {
  const skeletonMessages = Array(6).fill(null);

  return (
    <div className="p-4 space-y-4">
      {skeletonMessages.map((_, idx) => {
        const isMine = idx % 2 !== 0;
        return (
          <div
            key={idx}
            className={`flex items-end gap-2 ${isMine ? "justify-end" : "justify-start"}`}
          >
            {!isMine && (
              <div className="size-8 rounded-full bg-neutral-200 dark:bg-neutral-800 animate-pulse" />
            )}
            <div className="h-10 w-44 rounded-lg bg-neutral-200 dark:bg-neutral-800 animate-pulse" />
            {isMine && (
              <div className="size-8 rounded-full bg-neutral-200 dark:bg-neutral-800 animate-pulse" />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default MessageSkeleton;
