import { PrismaClient, UserRole } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("Admin@123", 10);

  const existingAdmin = await prisma.user.findUnique({
    where: {
      email: "admin@thetricityhub.com",
    },
  });

  if (!existingAdmin) {
    await prisma.user.create({
      data: {
        name: "Super Admin",
        email: "admin@thetricityhub.com",
        password: hashedPassword,
        role: UserRole.ADMIN,
      },
    });

    console.log("✅ Admin user created.");
  } else {
    console.log("ℹ️ Admin already exists.");
  }
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });