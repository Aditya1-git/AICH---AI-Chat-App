import { Link } from "react-router-dom";
import { LogOut, Moon, Sun, User } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { useThemeStore } from "../store/useThemeStore";

const Navbar = () => {
  const { authUser, logout } = useAuthStore();
  const { theme, toggleTheme } = useThemeStore();

  return (
    <header className="h-14 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black px-4 sm:px-6 flex items-center justify-between">
      <Link to="/" className="text-lg font-semibold tracking-tight text-black dark:text-white">
        AICH
      </Link>

      <nav className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle black and white theme"
          title={theme === "dark" ? "Switch to white theme" : "Switch to black theme"}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-sm text-neutral-700 hover:text-black hover:bg-neutral-100 dark:text-neutral-300 dark:hover:text-white dark:hover:bg-neutral-900 transition-colors cursor-pointer"
        >
          {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          <span className="hidden sm:inline">{theme === "dark" ? "White" : "Black"}</span>
        </button>

        {authUser && (
          <>
            <Link
              to="/profile"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-sm text-neutral-700 hover:text-black hover:bg-neutral-100 dark:text-neutral-300 dark:hover:text-white dark:hover:bg-neutral-900 transition-colors"
            >
              <User className="size-4" />
              <span className="hidden sm:inline">Profile</span>
            </Link>

            <button
              type="button"
              onClick={logout}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-sm text-neutral-700 hover:text-black hover:bg-neutral-100 dark:text-neutral-300 dark:hover:text-white dark:hover:bg-neutral-900 transition-colors cursor-pointer"
            >
              <LogOut className="size-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
