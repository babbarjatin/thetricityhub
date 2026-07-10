
"use client";

interface Props {
  businessId: number;
  type: "phone" | "whatsapp" | "website" | "direction";
  href: string;
  children: React.ReactNode;
  className?: string;
}

export default function BusinessActionButton({
  businessId,
  type,
  href,
  children,
  className,
}: Props) {
  async function handleClick() {
    try {
      await fetch("/api/analytics", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          businessId,
          type,
        }),
      });
    } catch (err) {
      console.error("Analytics error:", err);
    }

    window.open(href, "_blank");
  }

  return (
    <button
      onClick={handleClick}
      className={className}
    >
      {children}
    </button>
  );
}

