"use client";
import { createNote } from "@/app/api/notes";
import { useRouter } from "next/navigation";
import React, { EventHandler, MouseEventHandler } from "react";

export default function CreateNoteButton() {
  const router = useRouter();
  const handleCreateNote = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const response = await createNote();
    if (response.status != 201) console.log("Error while creating note");
    const data = await response.data.data;
    router.push(`/notes/${data.id}`);
  };
  return (
    <button
      className="border border-b p-2.5 rounded-md bg-black text-white font-semibold"
      onClick={handleCreateNote}
    >
      + Create
    </button>
  );
}
