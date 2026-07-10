/*
  Warnings:

  - You are about to drop the column `amenities` on the `Business` table. All the data in the column will be lost.
  - You are about to drop the column `featuredUntil` on the `Business` table. All the data in the column will be lost.
  - You are about to drop the column `googleMapLink` on the `Business` table. All the data in the column will be lost.
  - You are about to drop the column `keywords` on the `Business` table. All the data in the column will be lost.
  - You are about to drop the column `ownerName` on the `Business` table. All the data in the column will be lost.
  - You are about to drop the column `ownerPhone` on the `Business` table. All the data in the column will be lost.
  - You are about to drop the column `pincode` on the `Business` table. All the data in the column will be lost.
  - You are about to drop the column `premium` on the `Business` table. All the data in the column will be lost.
  - You are about to drop the column `priceRange` on the `Business` table. All the data in the column will be lost.
  - You are about to drop the column `services` on the `Business` table. All the data in the column will be lost.
  - You are about to drop the column `views` on the `Business` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Business" DROP COLUMN "amenities",
DROP COLUMN "featuredUntil",
DROP COLUMN "googleMapLink",
DROP COLUMN "keywords",
DROP COLUMN "ownerName",
DROP COLUMN "ownerPhone",
DROP COLUMN "pincode",
DROP COLUMN "premium",
DROP COLUMN "priceRange",
DROP COLUMN "services",
DROP COLUMN "views",
ADD COLUMN     "gallery" JSONB;

-- AlterTable
ALTER TABLE "BusinessGallery" ADD COLUMN     "sortOrder" INTEGER NOT NULL DEFAULT 0;
