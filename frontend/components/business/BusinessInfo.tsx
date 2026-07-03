import { Business } from "@prisma/client";
import {
  FaPhone,
  FaEnvelope,
  FaGlobe,
  FaMapMarkerAlt,
  FaStar,
  FaClock,
} from "react-icons/fa";

interface Props {
  business: Business;
}

export default function BusinessInfo({ business }: Props) {
  return (
    <section className="mt-8 rounded-2xl bg-white p-8 shadow-lg">
      <h2 className="mb-8 text-3xl font-bold">Business Information</h2>

      <div className="grid gap-6 md:grid-cols-2">
        <InfoRow
          icon={<FaPhone />}
          label="Phone"
          value={business.phone || "Not Available"}
        />

        <InfoRow
          icon={<FaEnvelope />}
          label="Email"
          value={business.email || "Not Available"}
        />

        <InfoRow
          icon={<FaGlobe />}
          label="Website"
          value={business.website || "Not Available"}
        />

        <InfoRow
          icon={<FaMapMarkerAlt />}
          label="Location"
          value={business.location}
        />

        <InfoRow
          icon={<FaStar />}
          label="Rating"
          value={`${business.rating} ⭐ (${business.reviews} Reviews)`}
        />

        <InfoRow
          icon={<FaClock />}
          label="Status"
          value={business.openNow ? "Open Now" : "Closed"}
        />
      </div>
    </section>
  );
}

interface RowProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

function InfoRow({ icon, label, value }: RowProps) {
  return (
    <div className="flex items-start gap-4 rounded-xl border p-4">
      <div className="mt-1 text-2xl text-blue-600">{icon}</div>

      <div>
        <h3 className="font-semibold">{label}</h3>

        <p className="break-all text-gray-600">{value}</p>
      </div>
    </div>
  );
}
