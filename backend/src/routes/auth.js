import { Router } from "express";
import { store } from "../store/memoryStore.js";
import { registerSchema, loginSchema } from "../validators/schemas.js";
import {
  hashPassword,
  verifyPassword,
  signToken,
  requireAuth,
  requireRole,
} from "../middleware/auth.js";

const router = Router();

router.post("/register", (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: parsed.error.flatten().fieldErrors,
    });
  }

  const { name, email, password, role } = parsed.data;
  const normalizedEmail = email.toLowerCase();

  if (store.users.some((u) => u.email === normalizedEmail)) {
    return res.status(409).json({ error: "Email is already registered" });
  }

  const user = {
    id: `usr-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    name,
    email: normalizedEmail,
    passwordHash: hashPassword(password),
    role,
    createdAt: new Date().toISOString(),
  };

  store.users.push(user);
  const token = signToken(user);

  return res.status(201).json({
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  });
});

router.post("/login", (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: parsed.error.flatten().fieldErrors,
    });
  }

  const normalizedEmail = parsed.data.email.toLowerCase();
  const user = store.users.find((u) => u.email === normalizedEmail);

  if (!user || !verifyPassword(parsed.data.password, user.passwordHash)) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const token = signToken(user);
  return res.json({
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  });
});

router.get("/me", requireAuth, (req, res) => {
  return res.json({
    user: {
      id: req.user.sub,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
    },
  });
});

router.get("/manager-check", requireAuth, requireRole("manager", "admin"), (req, res) => {
  return res.json({
    ok: true,
    message: "Access granted to property manager endpoint",
    role: req.user.role,
  });
});

export default router;