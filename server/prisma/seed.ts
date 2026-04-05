import "dotenv/config";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import prisma from "../src/lib/prisma";
import { Role } from "../src/generated/prisma/client";

const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_PASSWORD;

if (!email || !password) {
  console.error("ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env");
  process.exit(1);
}

// Signup-enabled auth instance for seeding only
const seedAuth = betterAuth({
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  emailAndPassword: { enabled: true },
});

const existing = await prisma.user.findUnique({ where: { email } });

if (!existing) {
  await seedAuth.api.signUpEmail({
    body: { email, password, name: "Admin" },
  });
  console.log(`Admin user created: ${email}`);
} else {
  console.log(`Admin user already exists: ${email}`);
}

await prisma.user.update({
  where: { email },
  data: { role: Role.admin },
});

console.log(`Role set to admin for: ${email}`);
