import "dotenv/config";

export const config = {
  port: Number(process.env.API_PORT ?? 4000),
  jwtSecret: process.env.JWT_SECRET ?? "dev-secret-change-me",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? "7d",
  defaultCommissionRate: Number(process.env.DEFAULT_COMMISSION_RATE ?? 0.15),
  appUrl: process.env.APP_URL ?? "http://localhost:3000"
};
