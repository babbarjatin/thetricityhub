import { Business } from "@prisma/client";
import { FaInfoCircle } from "react-icons/fa";

interface Props {
  business: Business;
}

export default function BusinessAbout({ business }: Props) {
  return (
    <section className="mt-8 rounded-2xl bg-white p-8 shadow-lg">
      <div className="mb-6 flex items-center gap-3">
        <FaInfoCircle className="text-3xl text-blue-600" />

        <h2 className="text-3xl font-bold">About Business</h2>
      </div>

      <p className="text-lg leading-8 text-gray-700">
        {business.description || "No description has been added yet."}
      </p>
    </section>
  );
}
