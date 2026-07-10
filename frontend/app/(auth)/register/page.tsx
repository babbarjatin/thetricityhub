
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { UserRole } from "@prisma/client";

async function registerOwner(formData: FormData) {
  "use server";

  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      role: UserRole.OWNER,
    },
  });

  redirect("/login");
}

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">

      <form
        action={registerOwner}
        className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md space-y-5"
      >

        <h1 className="text-3xl font-bold text-center">
          Business Owner Registration
        </h1>

        <input
          name="name"
          placeholder="Full Name"
          required
          className="border rounded-xl p-3 w-full"
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          required
          className="border rounded-xl p-3 w-full"
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          required
          className="border rounded-xl p-3 w-full"
        />

        <button
          className="bg-blue-600 hover:bg-blue-700 text-white w-full py-3 rounded-xl"
        >
          Create Owner Account
        </button>

      </form>

    </div>
  );

}
