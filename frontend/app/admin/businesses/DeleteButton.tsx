"use client";

import { useTransition } from "react";

interface Props {
  id: number;
  action: (id: number) => Promise<void>;
}

export default function DeleteButton({
  id,
  action,
}: Props) {
  const [pending, startTransition] = useTransition();

  function handleDelete() {
    const ok = confirm(
      "Are you sure you want to delete this business?"
    );

    if (!ok) return;

    startTransition(() => {
      action(id);
    });
  }

  return (
    <button
      onClick={handleDelete}
      disabled={pending}
      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg"
    >
      {pending ? "Deleting..." : "Delete"}
    </button>
  );
}