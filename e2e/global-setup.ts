import { execSync } from "child_process";

const TEST_DB_URL =
  "postgresql://davide:jw8s0F4@localhost:5432/helpdesk_test?schema=public";

const testEnv = {
  ...process.env,
  DATABASE_URL: TEST_DB_URL,
  BETTER_AUTH_SECRET: "BTAIDdbrnoQUzi9PXWIjerFUjS7w3NvKqgkDpS/Nrh4=",
  BETTER_AUTH_URL: "http://localhost:3001",
  ADMIN_EMAIL: "admin@test.com",
  ADMIN_PASSWORD: "password123",
};

export default async function globalSetup() {
  // Apply schema migrations to the test database
  execSync("bunx prisma migrate deploy", {
    cwd: "server",
    env: testEnv,
    stdio: "inherit",
  });

  // Seed the test admin user
  execSync("bun prisma/seed.ts", {
    cwd: "server",
    env: testEnv,
    stdio: "inherit",
  });
}
