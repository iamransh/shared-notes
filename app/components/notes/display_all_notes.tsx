"use client";
import { getAllNotes } from "@/app/api/notes";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function DisplayAllNotes() {
  const router = useRouter();
  const [notes, setNotes] = useState<any>();
  const [loading, setLoading] = useState<boolean>(true);

  const fetchAllNotes = async () => {
    try {
      setLoading(true);
      const res = await getAllNotes();
      if (res.status === 201) {
        setNotes(res.data.data);
        console.log(res.data.data);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllNotes();
  }, []);

  if (loading) {
    return (
      <div className="flex h-full w-full justify-center items-center">
        Fetching Notes...
      </div>
    );
  }

  if (!notes) {
    return (
      <div className="flex h-full w-full justify-center items-center">
        Start Creating Notes.
      </div>
    );
  }

  return (
    <div className="flex flex-wrap justify-center gap-4 m-4">
      {notes?.map((note: any) => {
        return (
          <div
            key={note?.id}
            onClick={() => {
              router.push(`/notes/${note?.id}`);
            }}
            className="cursor-pointer bg-amber-100 p-3 rounded-md w-50 h-50 flex flex-col justify-end"
          >
            <h2 className="text-sm font-semibold">{note?.title}</h2>
            <h3 className="text-sm">{note?.owner?.name}</h3>
            <h4 className="text-xs">{note?.updatedAt}</h4>
          </div>
        );
      })}
    </div>
  );
}
