import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Delete child records first
  await prisma.business.deleteMany();
  await prisma.category.deleteMany();

  // Create Categories
  const furniture = await prisma.category.create({
    data: {
      name: "Furniture",
      slug: "furniture",
      icon: "🛋️",
    },
  });

  const hotel = await prisma.category.create({
    data: {
      name: "Hotel",
      slug: "hotel",
      icon: "🏨",
    },
  });

  const realEstate = await prisma.category.create({
    data: {
      name: "Real Estate",
      slug: "real-estate",
      icon: "🏠",
    },
  });

  // Create Businesses
  await prisma.business.create({
    data: {
      name: "Luxury Furniture",
      categoryId: furniture.id,

      location: "Panchkula",
      address: "Industrial Area Phase-1, Panchkula",

      phone: "+91 9350228411",
      whatsapp: "919350228411",
      website: "https://thetricityhub.com",
      email: "info@thetricityhub.com",

      rating: 4.9,
      reviews: 248,

      image: "/business/furniture.jpg",
      cover: "/business/furniture-cover.jpg",

      description:
        "Premium furniture showroom offering luxury sofas, dining tables, beds and office furniture.",

      openNow: true,
    },
  });

  await prisma.business.create({
    data: {
      name: "Apple Resort",
      categoryId: hotel.id,

      location: "Zirakpur",

      rating: 4.8,
      reviews: 175,

      description: "Luxury family resort with banquet halls and rooms.",

      openNow: true,
    },
  });

  await prisma.business.create({
    data: {
      name: "Elite Homes",
      categoryId: realEstate.id,

      location: "Zirakpur",

      rating: 4.7,
      reviews: 98,

      description: "Premium residential apartments and builder floors.",

      openNow: true,
    },
  });

  console.log("✅ Database Seeded Successfully");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
