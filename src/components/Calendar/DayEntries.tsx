import { Stars } from "./Stars";

export function DayEntries({
  entries,
  onClick,
}: {
  entries: any[];
  onClick: (id?: string) => void;
}) {
  if (!entries?.length) return null;
  return (
    <div className="flex flex-col gap-1">
      {entries.map((e) => (
        <button
          key={e.id}
          className="relative text-left rounded-md overflow-hidden border bg-white group"
          onClick={() => onClick(e.id)}
        >
          {e.image ? (
            <div className="relative w-full h-14 md:h-20">
              <img src={e.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute top-0 left-0 right-0 flex justify-center pt-0.5">
                <Stars n={e.rating || 0} />
              </div>
            </div>
          ) : (
            <div className="px-2 py-1">
              <div className="flex items-center gap-1">
                <Stars n={e.rating || 0} />
                <span className="truncate text-[11px] md:text-xs font-medium">{e.description}</span>
              </div>
            </div>
          )}
          {e.categories?.length > 0 && (
            <div className="px-1.5 pb-1 flex flex-wrap gap-1">
              {e.categories.slice(0, 3).map((c: string) => (
                <span key={c} className="text-[9px] px-1.5 py-0.5 rounded-full bg-white/90 border backdrop-blur">
                  {c}
                </span>
              ))}
            </div>
          )}
        </button>
      ))}
    </div>
  );
}
