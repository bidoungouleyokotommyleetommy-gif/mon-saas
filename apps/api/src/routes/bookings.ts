import { Router } from "express";
import { z } from "zod";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { prisma } from "../prisma.js";
import { buildCommission } from "../services/commission.js";
import { createPaymentIntent } from "../services/payments.js";

export const bookingsRouter = Router();

const bookingSchema = z.object({
  body: z.object({
    listingId: z.string(),
    checkIn: z.string().datetime(),
    checkOut: z.string().datetime(),
    guests: z.number().int().positive(),
    travelerWhatsapp: z.string().min(8)
  })
});

bookingsRouter.post("/", requireAuth, requireRole("TRAVELER", "ADMIN"), validate(bookingSchema), async (req, res) => {
  const listing = await prisma.listing.findUnique({
    where: { id: req.body.listingId },
    include: { agency: true }
  });
  if (!listing) return res.status(404).json({ message: "Logement introuvable" });
  if (req.body.guests > listing.capacity) return res.status(400).json({ message: "Capacite insuffisante" });

  const checkIn = new Date(req.body.checkIn);
  const checkOut = new Date(req.body.checkOut);
  const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / 86_400_000);
  if (nights < 1) return res.status(400).json({ message: "Dates invalides" });

  const totalAmount = nights * listing.pricePerNight;
  const agencyRate =
    listing.agency.commissionRate === null ? undefined : Number(listing.agency.commissionRate);
  const commission = buildCommission(totalAmount, agencyRate);

  const booking = await prisma.booking.create({
    data: {
      checkIn,
      checkOut,
      guests: req.body.guests,
      nights,
      totalAmount,
      commissionRate: commission.commissionRate,
      commissionAmount: commission.commissionAmount,
      agencyPayout: commission.agencyPayout,
      travelerId: req.user!.id,
      travelerWhatsapp: req.body.travelerWhatsapp,
      agencyId: listing.agencyId,
      listingId: listing.id
    }
  });

  const cashPayment = await createPaymentIntent({ bookingId: booking.id, amount: totalAmount, provider: "cash" });
  res.status(201).json({
    booking,
    cashPayment,
    nextStep: "Le proprietaire recoit la demande. Si elle est acceptee, l'equipe interne recoit le numero WhatsApp du client."
  });
});

bookingsRouter.get("/me", requireAuth, async (req, res) => {
  const bookings = await prisma.booking.findMany({
    where: req.user!.role === "TRAVELER" ? { travelerId: req.user!.id } : undefined,
    include: { listing: { include: { photos: true } }, agency: true },
    orderBy: { createdAt: "desc" }
  });
  res.json({ bookings });
});

bookingsRouter.patch("/:id/status", requireAuth, requireRole("OWNER", "ADMIN"), async (req, res) => {
  const status = z.enum(["OWNER_ACCEPTED", "OWNER_REFUSED", "CANCELLED", "CONFIRMED_BY_TEAM", "COMPLETED"]).parse(req.body.status);
  const booking = await prisma.booking.update({ where: { id: String(req.params.id) }, data: { status } });
  res.json({ booking });
});
