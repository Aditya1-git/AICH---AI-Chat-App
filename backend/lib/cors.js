const DEFAULT_ORIGINS = [
  "http://localhost:5173",
  "https://aich-ai-chat-app.vercel.app",
];

const normalizeOrigin = (origin) => origin.trim().replace(/\/+$/, "");

export const getAllowedOrigins = () => {
  const envOrigins = (process.env.CLIENT_URL || "")
    .split(",")
    .map(normalizeOrigin)
    .filter(Boolean);

  return [...new Set([...DEFAULT_ORIGINS, ...envOrigins])];
};
