import { Router } from "express";
import type { NextFunction, Request, Response } from "express";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { prisma } from "../prisma.js";

export const adminRouter = Router();

adminRouter.use(requireAuth, requireRole("ADMIN"));

const requirePrimaryAdmin = async (req: Request, res: Response, next: NextFunction) => {
  const admin = await prisma.user.findUnique({ where: { id: req.user!.id } });
  if (!admin?.isPrimaryAdmin) {
    return res.status(403).json({ message: "Admin principal requis" });
  }
  return next();
};

adminRouter.get("/stats", async (_req, res) => {
  const [users, agencies, bookings, revenue] = await Promise.all([
    prisma.user.count(),
    prisma.agency.count(),
    prisma.booking.count(),
    prisma.booking.aggregate({ _sum: { totalAmount: true, commissionAmount: true, agencyPayout: true } })
  ]);
  res.json({ users, agencies, bookings, revenue: revenue._sum });
});

adminRouter.get("/agencies", async (_req, res) => {
  const agencies = await prisma.agency.findMany({ include: { owner: true, listings: true } });
  res.json({ agencies });
});

adminRouter.get("/admins", async (_req, res) => {
  const admins = await prisma.user.findMany({
    where: { role: "ADMIN" },
    select: { id: true, email: true, name: true, isPrimaryAdmin: true, createdAt: true },
    orderBy: { createdAt: "asc" }
  });
  res.json({ admins });
});

adminRouter.post("/admins", requirePrimaryAdmin, async (req, res) => {
  const payload = z.object({
    email: z.string().email(),
    name: z.string().min(2),
    password: z.string().min(10),
    isPrimaryAdmin: z.boolean().default(false)
  }).parse(req.body);

  const passwordHash = await bcrypt.hash(payload.password, 12);
  const admin = await prisma.user.create({
    data: {
      email: payload.email,
      name: payload.name,
      passwordHash,
      role: "ADMIN",
      isPrimaryAdmin: payload.isPrimaryAdmin
    },
    select: { id: true, email: true, name: true, isPrimaryAdmin: true }
  });
  res.status(201).json({ admin });
});

adminRouter.delete("/admins/:id", requirePrimaryAdmin, async (req, res) => {
  const id = String(req.params.id);
  if (id === req.user!.id) {
    return res.status(400).json({ message: "Impossible de retirer son propre compte admin" });
  }
  await prisma.user.delete({ where: { id } });
  res.status(204).send();
});

adminRouter.patch("/agencies/:id/suspend", async (req, res) => {
  const agency = await prisma.agency.update({ where: { id: req.params.id }, data: { status: "SUSPENDED" } });
  res.json({ agency });
});

adminRouter.put("/settings/commission", async (req, res) => {
  const rate = z.number().min(0).max(0.5).parse(req.body.rate);
  const setting = await prisma.platformSetting.upsert({
    where: { key: "commissionRate" },
    create: { key: "commissionRate", value: String(rate) },
    update: { value: String(rate) }
  });
  res.json({ setting });
});
