import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("Admin@123", 10);

  const admin = await prisma.admin.upsert({
    where: {
      email: "admin@thetricityhub.com",
    },
    update: {
    name: "Jiten Babbar",
    password: hashedPassword,
    role: "ADMIN",
    active: true,
    },
    create: {
      name: "Jiten Babbar",
      email: "admin@thetricityhub.com",
      password: hashedPassword,
      role: "ADMIN",
      active: true,
    },
  });

  console.log("✅ Admin Created");
  console.log(admin);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });