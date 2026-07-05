import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { adminRouter } from "./routes/admin.js";
import { agenciesRouter } from "./routes/agencies.js";
import { authRouter } from "./routes/auth.js";
import { bookingsRouter } from "./routes/bookings.js";
import { favoritesRouter } from "./routes/favorites.js";
import { listingsRouter } from "./routes/listings.js";
import { reviewsRouter } from "./routes/reviews.js";

export const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(morgan("dev"));

app.get("/api/health", (_req, res) => res.json({ ok: true, service: "stay-agency-api" }));
app.use("/api/auth", authRouter);
app.use("/api/listings", listingsRouter);
app.use("/api/bookings", bookingsRouter);
app.use("/api/agencies", agenciesRouter);
app.use("/api/admin", adminRouter);
app.use("/api/favorites", favoritesRouter);
app.use("/api/reviews", reviewsRouter);

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ message: "Erreur serveur" });
});
