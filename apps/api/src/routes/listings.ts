import { Router } from "express";
import { z } from "zod";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { prisma } from "../prisma.js";

export const listingsRouter = Router();

listingsRouter.get("/", async (req, res) => {
  const city = String(req.query.city ?? "");
  const minPrice = Number(req.query.minPrice ?? 0);
  const maxPrice = Number(req.query.maxPrice ?? 1000000);
  const guests = Number(req.query.guests ?? 1);

  const listings = await prisma.listing.findMany({
    where: {
      isPublished: true,
      city: city ? { contains: city, mode: "insensitive" } : undefined,
      pricePerNight: { gte: minPrice, lte: maxPrice },
      capacity: { gte: guests }
    },
    include: { photos: true, agency: { select: { name: true, city: true } }, reviews: true },
    orderBy: { createdAt: "desc" }
  });
  res.json({ listings });
});

listingsRouter.get("/:id", async (req, res) => {
  const listing = await prisma.listing.findUnique({
    where: { id: String(req.params.id) },
    include: { photos: true, availability: true, reviews: { include: { user: true } }, agency: true }
  });
  if (!listing) return res.status(404).json({ message: "Logement introuvable" });
  res.json({ listing });
});

const listingSchema = z.object({
  body: z.object({
    title: z.string().min(4),
    description: z.string().min(20),
    city: z.string().min(2),
    address: z.string().min(4),
    latitude: z.number().optional(),
    longitude: z.number().optional(),
    pricePerNight: z.number().int().positive(),
    capacity: z.number().int().positive(),
    bedrooms: z.number().int().nonnegative(),
    bathrooms: z.number().int().positive(),
    amenities: z.array(z.string()).default([]),
    isPublished: z.boolean().default(false),
    agencyId: z.string().optional()
  })
});

listingsRouter.post("/", requireAuth, requireRole("OWNER", "ADMIN"), validate(listingSchema), async (req, res) => {
  const agency = await prisma.agency.findFirst({ where: { ownerId: req.user!.id } });
  const agencyId = req.user!.role === "ADMIN" ? req.body.agencyId : agency?.id;
  if (!agencyId) return res.status(400).json({ message: "Agence requise" });

  const listing = await prisma.listing.create({
    data: { ...req.body, agencyId }
  });
  res.status(201).json({ listing });
});

listingsRouter.put("/:id", requireAuth, requireRole("OWNER", "ADMIN"), validate(listingSchema), async (req, res) => {
  const listing = await prisma.listing.update({
    where: { id: String(req.params.id) },
    data: req.body
  });
  res.json({ listing });
});

listingsRouter.delete("/:id", requireAuth, requireRole("OWNER", "ADMIN"), async (req, res) => {
  await prisma.listing.delete({ where: { id: String(req.params.id) } });
  res.status(204).send();
});
