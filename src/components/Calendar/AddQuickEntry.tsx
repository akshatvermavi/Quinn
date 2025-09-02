import React, { useMemo, useState } from "react";
import { useJournalStore } from "../../hooks/useJournalStore";
import { pad } from "../../utils/dateUtils";

export function AddEntryForm({ onClose }: { onClose: () => void }) {
  const { addEntry } = useJournalStore();
  const todayISO = useMemo(() => {
    const d = new Date();
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }, []);

  const [imgUrl, setImgUrl] = useState("");
  const [rating, setRating] = useState(4.0);
  const [categories, setCategories] = useState("");
  const [date, setDate] = useState(todayISO);
  const [description, setDescription] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    addEntry({
      date,
      image: imgUrl,
      rating,
      categories: categories
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean),
      description,
    });
    onClose();
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      <div>
        <label className="text-sm text-gray-700">Image URL</label>
        <input value={imgUrl} onChange={(e) => setImgUrl(e.target.value)} className="mt-1 w-full border rounded px-3 py-2 text-sm" placeholder="https://..." />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="text-sm text-gray-700">Date</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1 w-full border rounded px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="text-sm text-gray-700">Rating</label>
          <input type="number" step="0.1" min="0" max="5" value={rating} onChange={(e) => setRating(Number(e.target.value))} className="mt-1 w-full border rounded px-3 py-2 text-sm" />
        </div>
      </div>
      <div>
        <label className="text-sm text-gray-700">Categories (comma separated)</label>
        <input value={categories} onChange={(e) => setCategories(e.target.value)} className="mt-1 w-full border rounded px-3 py-2 text-sm" placeholder="Fitness, Mood" />
      </div>
      <div>
        <label className="text-sm text-gray-700">Description</label>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="mt-1 w-full border rounded px-3 py-2 text-sm" rows={3} />
      </div>
      <div className="flex justify-end gap-2 pt-1">
        <button type="button" onClick={onClose} className="px-3 py-2 rounded border">Cancel</button>
        <button type="submit" className="px-3 py-2 rounded bg-indigo-600 text-white">Add</button>
      </div>
    </form>
  );
}

export default function AddQuickEntry() { return null }
