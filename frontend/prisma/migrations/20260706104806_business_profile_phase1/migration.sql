-- AlterTable
ALTER TABLE "Business" ADD COLUMN     "employees" TEXT,
ADD COLUMN     "establishedYear" INTEGER,
ADD COLUMN     "gstNumber" TEXT,
ADD COLUMN     "homeDelivery" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "languages" TEXT,
ADD COLUMN     "ownerName" TEXT,
ADD COLUMN     "parking" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "priceRange" TEXT,
ADD COLUMN     "wheelchairAccess" BOOLEAN NOT NULL DEFAULT false;
