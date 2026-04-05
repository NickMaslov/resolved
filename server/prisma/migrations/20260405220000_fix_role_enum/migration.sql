-- CreateEnum (idempotent)
DO $$ BEGIN
  CREATE TYPE "Role" AS ENUM ('admin', 'agent');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- AlterTable: safely convert TEXT column to native enum, preserving existing data
-- No-op if column is already the correct type
DO $$ BEGIN
  IF (SELECT data_type FROM information_schema.columns
      WHERE table_name = 'user' AND column_name = 'role') = 'text' THEN
    ALTER TABLE "user" ALTER COLUMN "role" DROP DEFAULT;
    ALTER TABLE "user" ALTER COLUMN "role" TYPE "Role" USING "role"::"Role";
    ALTER TABLE "user" ALTER COLUMN "role" SET DEFAULT 'agent'::"Role";
  END IF;
END $$;
