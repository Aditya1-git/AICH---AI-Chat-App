import { Users } from "lucide-react";

const SidebarSkeleton = () => {
  const skeletonContacts = Array(8).fill(null);

  return (
    <aside className="h-full w-20 lg:w-72 border-r border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black flex flex-col shrink-0">
      <div className="border-b border-neutral-200 dark:border-neutral-800 px-4 py-3.5">
        <div className="flex items-center justify-center lg:justify-start gap-2">
          <Users className="size-5 text-black dark:text-white" />
          <span className="font-medium text-sm text-black dark:text-white hidden lg:block">
            Contacts
          </span>
        </div>
      </div>

      <div className="overflow-y-auto flex-1 py-2">
        {skeletonContacts.map((_, idx) => (
          <div
            key={idx}
            className="w-full px-3 py-2.5 flex items-center justify-center lg:justify-start gap-3"
          >
            <div className="size-10 rounded-full bg-neutral-200 dark:bg-neutral-800 animate-pulse shrink-0" />
            <div className="hidden lg:block flex-1 space-y-2">
              <div className="h-3.5 w-28 bg-neutral-200 dark:bg-neutral-800 rounded animate-pulse" />
              <div className="h-2.5 w-14 bg-neutral-200 dark:bg-neutral-800 rounded animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default SidebarSkeleton;
