import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { prisma } from "../prisma.js";

export const favoritesRouter = Router();

favoritesRouter.get("/", requireAuth, async (req, res) => {
  const favorites = await prisma.favorite.findMany({
    where: { userId: req.user!.id },
    include: { listing: { include: { photos: true, agency: true } } }
  });
  res.json({ favorites });
});

favoritesRouter.post("/:listingId", requireAuth, async (req, res) => {
  const listingId = String(req.params.listingId);
  const favorite = await prisma.favorite.upsert({
    where: { userId_listingId: { userId: req.user!.id, listingId } },
    create: { userId: req.user!.id, listingId },
    update: {}
  });
  res.status(201).json({ favorite });
});

favoritesRouter.delete("/:listingId", requireAuth, async (req, res) => {
  const listingId = String(req.params.listingId);
  await prisma.favorite.delete({
    where: { userId_listingId: { userId: req.user!.id, listingId } }
  });
  res.status(204).send();
});
