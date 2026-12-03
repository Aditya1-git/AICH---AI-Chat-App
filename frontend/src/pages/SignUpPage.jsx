import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { useAuthStore } from "../store/useAuthStore";

const SignUpPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const { signup, isSigningUp } = useAuthStore();

  const validateForm = () => {
    if (!formData.fullName.trim()) return toast.error("Full name is required");
    if (!formData.email.trim()) return toast.error("Email is required");
    if (!/\S+@\S+\.\S+/.test(formData.email)) return toast.error("Invalid email format");
    if (!formData.password) return toast.error("Password is required");
    if (formData.password.length < 6) return toast.error("Password must be at least 6 characters");
    if (/\s/.test(formData.password)) return toast.error("Password must not contain spaces");
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm() === true) {
      signup(formData);
    }
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center bg-neutral-50 dark:bg-black px-4">
      <div className="w-full max-w-sm bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg p-6">
        <div className="mb-6">
          <h1 className="text-xl font-semibold text-black dark:text-white">Create account</h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Get started with your free account
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-800 dark:text-neutral-200 mb-1">
              Full name
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 text-sm bg-white dark:bg-black text-black dark:text-white border border-neutral-300 dark:border-neutral-700 rounded-md focus:outline-none focus:border-black dark:focus:border-white placeholder:text-neutral-400 dark:placeholder:text-neutral-600"
              placeholder="John Doe"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-800 dark:text-neutral-200 mb-1">
              Email
            </label>
            <input
              type="email"
              className="w-full px-3 py-2 text-sm bg-white dark:bg-black text-black dark:text-white border border-neutral-300 dark:border-neutral-700 rounded-md focus:outline-none focus:border-black dark:focus:border-white placeholder:text-neutral-400 dark:placeholder:text-neutral-600"
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-800 dark:text-neutral-200 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                className="w-full px-3 py-2 pr-10 text-sm bg-white dark:bg-black text-black dark:text-white border border-neutral-300 dark:border-neutral-700 rounded-md focus:outline-none focus:border-black dark:focus:border-white placeholder:text-neutral-400 dark:placeholder:text-neutral-600"
                placeholder="••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-neutral-400 hover:text-black dark:hover:text-white cursor-pointer"
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSigningUp}
            className="w-full py-2 px-4 bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 text-sm font-medium rounded-md disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
          >
            {isSigningUp ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                <span>Creating account...</span>
              </>
            ) : (
              "Create account"
            )}
          </button>
        </form>

        <p className="text-center text-sm text-neutral-500 dark:text-neutral-400 mt-5">
          Already have an account?{" "}
          <Link to="/login" className="text-black dark:text-white font-medium underline underline-offset-4">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUpPage;
