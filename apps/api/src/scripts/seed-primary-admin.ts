import "dotenv/config";
import bcrypt from "bcryptjs";
import { prisma } from "../prisma.js";

const email = process.env.PRIMARY_ADMIN_EMAIL;
const password = process.env.PRIMARY_ADMIN_PASSWORD;
const name = process.env.PRIMARY_ADMIN_NAME ?? "Admin principal";

if (!email || !password || password.length < 10) {
  throw new Error("PRIMARY_ADMIN_EMAIL et PRIMARY_ADMIN_PASSWORD de 10 caracteres minimum sont requis.");
}

const passwordHash = await bcrypt.hash(password, 12);

const admin = await prisma.user.upsert({
  where: { email },
  create: {
    email,
    name,
    passwordHash,
    role: "ADMIN",
    isPrimaryAdmin: true
  },
  update: {
    name,
    passwordHash,
    role: "ADMIN",
    isPrimaryAdmin: true
  },
  select: { email: true, isPrimaryAdmin: true }
});

console.log(`Primary admin ready: ${admin.email}`);
await prisma.$disconnect();
