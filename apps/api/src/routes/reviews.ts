import { Router } from "express";
import { z } from "zod";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { prisma } from "../prisma.js";

export const reviewsRouter = Router();

const reviewSchema = z.object({
  body: z.object({
    bookingId: z.string(),
    listingId: z.string(),
    rating: z.number().int().min(1).max(5),
    comment: z.string().min(8)
  })
});

reviewsRouter.post("/", requireAuth, requireRole("TRAVELER"), validate(reviewSchema), async (req, res) => {
  const review = await prisma.review.create({
    data: { ...req.body, userId: req.user!.id }
  });
  res.status(201).json({ review });
});
