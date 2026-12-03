const SIZE_CLASSES = {
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-20 text-xl",
};

function getInitials(name) {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const Avatar = ({ src, name, size = "md", online = false }) => {
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  return (
    <div className="relative inline-flex shrink-0">
      {src ? (
        <img
          src={src}
          alt={name || "User"}
          className={`${sizeClass} rounded-full object-cover border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900`}
        />
      ) : (
        <div
          className={`${sizeClass} rounded-full border border-neutral-300 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 font-medium flex items-center justify-center select-none`}
        >
          {getInitials(name)}
        </div>
      )}

      {online && (
        <span
          title="Online"
          className="absolute bottom-0 right-0 size-2.5 rounded-full bg-black ring-2 ring-white dark:bg-white dark:ring-black"
        />
      )}
    </div>
  );
};

export default Avatar;
