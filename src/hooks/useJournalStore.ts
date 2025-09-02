import { useEffect, useMemo, useState } from "react";
import { MOCK_JOURNALS } from "../data/mockJournals";

export function useJournalStore() {
  const [entries, setEntries] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const raw = localStorage.getItem("quinn_journals_v1");
        if (raw) {
          setEntries(JSON.parse(raw));
          return;
        }
        const provided = [
          { imgUrl: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg", rating: 4.8, categories: ["Deep Conditioning","Moisture","Hair Growth","Natural Products"], date: "05/08/2025", description: "Finally tried the coconut oil deep conditioning treatment. My hair feels incredibly soft and manageable. Noticed significantly less breakage during combing." },
          { imgUrl: "https://images.pexels.com/photos/33669506/pexels-photo-33669506.jpeg", rating: 3.5, categories: ["Protein Treatment","Hair Repair","Salon Visit"], date: "12/08/2025", description: "Protein treatment at the salon. Hair feels a bit stiff - might have been too much protein. Need to balance with more moisture next time." },
          { imgUrl: "https://images.pexels.com/photos/33653029/pexels-photo-33653029.jpeg", rating: 4.5, categories: ["Protective Style","Braids","Scalp Care"], date: "20/08/2025", description: "Got box braids installed. Used tea tree oil on scalp before installation. Feeling confident about this protective style for the next few weeks." },
          { imgUrl: "https://images.pexels.com/photos/33659051/pexels-photo-33659051.png", rating: 4.2, categories: ["Hair Mask","DIY Treatment","Hydration"], date: "28/08/2025", description: "Made a DIY avocado and honey hair mask. Hair feels incredibly nourished. Will definitely repeat this treatment next month." },
          { imgUrl: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg", rating: 5.0, categories: ["New Product","Leave-in Conditioner","Curl Definition"], date: "03/09/2025", description: "Tried the new curl-defining leave-in conditioner. Amazing results! Perfect curl definition without any crunch. Found my holy grail product!" },
          { imgUrl: "https://images.pexels.com/photos/33699867/pexels-photo-33699867.jpeg", rating: 3.8, categories: ["Trim","Hair Health","Split Ends"], date: "10/09/2025", description: "Got a much-needed trim today. Removed about an inch of damaged ends. Hair looks healthier but shorter than expected." },
          { imgUrl: "https://images.pexels.com/photos/33703919/pexels-photo-33703919.jpeg", rating: 4.6, categories: ["Oil Treatment","Scalp Massage","Growth"], date: "15/09/2025", description: "Weekly scalp massage with rosemary oil blend. Starting to notice new growth at temples. Consistent routine is paying off!" },
          { imgUrl: "https://images.pexels.com/photos/33681810/pexels-photo-33681810.jpeg", rating: 4.0, categories: ["Wash Day","Detangling","Deep Clean"], date: "20/09/2025", description: "Thorough wash day with clarifying shampoo. Took time to properly section and detangle. Hair feels clean and refreshed." },
          { imgUrl: "https://images.pexels.com/photos/33711580/pexels-photo-33711580.jpeg", rating: 4.7, categories: ["Heatless Styling","Overnight Routine","Waves"], date: "25/09/2025", description: "Tried silk rope braid overnight for heatless waves. Woke up to beautiful, bouncy waves. Love this damage-free styling method!" },
          { imgUrl: "https://images.pexels.com/photos/33714711/pexels-photo-33714711.jpeg", rating: 4.3, categories: ["Color Care","Purple Shampoo","Toning"], date: "30/09/2025", description: "Used purple shampoo to tone highlights. Color looks refreshed and brassy tones are gone. Need to remember not to leave it on too long next time." },
        ];
        const toISO = (d: string) => {
          const [dd, mm, yyyy] = d.split("/");
          return `${yyyy}-${mm.padStart(2, "0")}-${dd.padStart(2, "0")}`;
        };
        const transformed = provided.map((p) => ({
          id: crypto.randomUUID?.() || String(Math.random()),
          date: toISO(p.date),
          image: p.imgUrl,
          rating: p.rating,
          categories: p.categories,
          description: p.description,
        }));
        const data = [...transformed, ...MOCK_JOURNALS];
        setEntries(data);
        localStorage.setItem("quinn_journals_v1", JSON.stringify(data));
      } catch (e) {
        setEntries(MOCK_JOURNALS);
      }
    })();
  }, []);

  useEffect(() => {
    if (entries?.length) {
      localStorage.setItem("quinn_journals_v1", JSON.stringify(entries));
    }
  }, [entries]);

  const addEntry = (e: any) =>
    setEntries((prev) => [
      { ...e, id: crypto.randomUUID?.() || String(Date.now()) },
      ...prev,
    ]);

  const updateEntry = (id: string, patch: any) =>
    setEntries((prev) =>
      prev.map((x) => (x.id === id ? { ...x, ...patch } : x))
    );

  const deleteEntry = (id: string) =>
    setEntries((prev) => prev.filter((x) => x.id !== id));

  const entriesByDate = useMemo(() => {
    const map = new Map<string, any[]>();
    for (const e of entries) {
      map.set(e.date, [...(map.get(e.date) || []), e]);
    }
    return map;
  }, [entries]);

  const sortedEntries = useMemo(() => {
    return [...entries].sort((a, b) =>
      a.date < b.date ? -1 : a.date > b.date ? 1 : 0
    );
  }, [entries]);

  return {
    entries,
    addEntry,
    updateEntry,
    deleteEntry,
    entriesByDate,
    sortedEntries,
  } as const;
}
