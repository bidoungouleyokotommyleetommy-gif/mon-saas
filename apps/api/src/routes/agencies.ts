import { Router } from "express";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { prisma } from "../prisma.js";

export const agenciesRouter = Router();

agenciesRouter.get("/dashboard", requireAuth, requireRole("OWNER", "ADMIN"), async (req, res) => {
  const agency = await prisma.agency.findFirst({ where: { ownerId: req.user!.id } });
  if (!agency) return res.status(404).json({ message: "Agence introuvable" });

  const [listings, bookings, revenue] = await Promise.all([
    prisma.listing.count({ where: { agencyId: agency.id } }),
    prisma.booking.count({ where: { agencyId: agency.id } }),
    prisma.booking.aggregate({
      where: { agencyId: agency.id, status: { in: ["OWNER_ACCEPTED", "CONFIRMED_BY_TEAM", "COMPLETED"] } },
      _sum: { totalAmount: true, commissionAmount: true, agencyPayout: true }
    })
  ]);

  res.json({ agency, stats: { listings, bookings, revenue: revenue._sum } });
});

agenciesRouter.get("/customers", requireAuth, requireRole("OWNER", "ADMIN"), async (req, res) => {
  const agency = await prisma.agency.findFirst({ where: { ownerId: req.user!.id } });
  const customers = await prisma.booking.findMany({
    where: { agencyId: agency?.id },
    select: { traveler: { select: { id: true, name: true, email: true, phone: true } } },
    distinct: ["travelerId"]
  });
  res.json({ customers: customers.map((item) => item.traveler) });
});
