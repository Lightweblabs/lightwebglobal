import jwt from "jsonwebtoken";

export function allowRoles(...roles) {
  return (req, res, next) => {
    if (!req.auth || !roles.includes(req.auth.role)) {
      return res.status(403).json({ message: "You do not have permission to access this resource." });
    }
    next();
  };
}

// Admin/staff tokens must be issued by a trusted provisioning/authentication flow.
export function requireAdmin(req, res, next) {
  const token = req.headers.authorization?.startsWith("Bearer ")
    ? req.headers.authorization.slice(7) : null;
  if (!token) return res.status(401).json({ message: "Administrator sign-in is required." });
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (!["admin", "staff"].includes(payload.role)) {
      return res.status(403).json({ message: "Administrator access is required." });
    }
    req.auth = payload;
    next();
  } catch {
    return res.status(401).json({ message: "Your administrator session is invalid or expired." });
  }
}
