-- AlterTable
ALTER TABLE "admins" ADD COLUMN     "name" TEXT,
ADD COLUMN     "role" TEXT NOT NULL DEFAULT 'admin';
