import jwt from "jsonwebtoken";

export const getCookieOptions = () => {
  const isProduction =
    process.env.NODE_ENV === "production" ||
    Boolean(process.env.RENDER) ||
    Boolean(process.env.VERCEL);
  return {
    httpOnly: true,
    // Cross-site requests (Vercel frontend -> Render backend) require SameSite=None + Secure
    sameSite: isProduction ? "none" : "strict",
    secure: isProduction,
  };
};

export const generateToken = (userId, res) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  res.cookie("jwt", token, {
    maxAge: 7 * 24 * 60 * 60 * 1000,
    ...getCookieOptions(),
  });

  return token;
};
