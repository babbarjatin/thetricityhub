"use client";

import { useTransition } from "react";
import { deleteBusiness } from "@/app/admin/businesses/actions";

interface Props {
  id: number;
}

export default function DeleteBusinessButton({ id }: Props) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this business?"
    );

    if (!confirmed) return;

    startTransition(async () => {
      await deleteBusiness(id);
    });
  }

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="rounded-lg bg-red-600 px-3 py-2 text-white hover:bg-red-700 disabled:opacity-50"
    >
      {isPending ? "Deleting..." : "Delete"}
    </button>
  );
}
