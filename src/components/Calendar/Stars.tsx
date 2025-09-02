import { Star } from "lucide-react";

export function Stars({ n }: { n: number }) {
  const full = Math.floor(n);
  const hasHalf = n - full >= 0.5;
  return (
    <span className="flex items-center">
      {Array.from({ length: 5 }).map((_, i) => {
        const isFull = i < full;
        const isHalf = !isFull && hasHalf && i === full;
        return (
          <span key={i} className="relative inline-flex">
            <Star size={12} className="opacity-30" />
            {(isFull || isHalf) && (
              <Star
                size={12}
                className="absolute left-0 top-0 fill-yellow-400"
                style={{ clipPath: isHalf ? "inset(0 50% 0 0)" : undefined }}
              />
            )}
          </span>
        );
      })}
    </span>
  );
}
