import bcrypt from "bcryptjs";
import { Router } from "express";
import jwt, { type SignOptions } from "jsonwebtoken";
import { z } from "zod";
import { config } from "../config.js";
import { validate } from "../middleware/validate.js";
import { prisma } from "../prisma.js";

export const authRouter = Router();

const signToken = (user: { id: string; role: string }) =>
  jwt.sign({ id: user.id, role: user.role }, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn as SignOptions["expiresIn"]
  });

const registerSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(8),
    name: z.string().min(2),
    phone: z.string().optional(),
    role: z.enum(["TRAVELER", "OWNER"]).default("TRAVELER")
  })
});

authRouter.post("/register", validate(registerSchema), async (req, res) => {
  const { password, ...payload } = req.body;
  const passwordHash = await bcrypt.hash(password, 12);
  const user = await prisma.user.create({
    data: { ...payload, passwordHash },
    select: { id: true, email: true, name: true, role: true }
  });
  const token = signToken(user);
  res.status(201).json({ user, token });
});

const loginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(8)
  })
});

authRouter.post("/login", validate(loginSchema), async (req, res) => {
  const user = await prisma.user.findUnique({ where: { email: req.body.email } });
  if (!user || !(await bcrypt.compare(req.body.password, user.passwordHash))) {
    return res.status(401).json({ message: "Identifiants invalides" });
  }
  const token = signToken(user);
  res.json({ user: { id: user.id, email: user.email, name: user.name, role: user.role }, token });
});
