import React from "react";
import { AnimatePresence, motion } from "framer-motion";

interface Entry {
  id: string;
  date: string;
  image?: string;
  rating?: number;
  categories?: string[];
  description: string;
}

interface JournalModalProps {
  entries: Entry[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const JournalModal: React.FC<JournalModalProps> = ({ entries, index, onClose, onPrev, onNext }) => {
  const current = entries[index];
  if (!current) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center [padding:env(safe-area-inset)]">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative w-full max-w-md mx-auto px-3">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="relative bg-white rounded-2xl shadow-xl overflow-hidden"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => {
              if (info.offset.x > 80) onPrev();
              if (info.offset.x < -80) onNext();
            }}
          >
            {current.image && (
              <img src={current.image} alt="" className="w-full h-48 object-cover" />
            )}
            <div className="p-4">
              <div className="text-xs text-gray-500 mb-1">{current.date}</div>
              <div className="text-base font-semibold mb-2">{current.description}</div>
              {current.categories?.length ? (
                <div className="flex flex-wrap gap-1 mb-3">
                  {current.categories.map((c) => (
                    <span key={c} className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-700 text-xs">{c}</span>
                  ))}
                </div>
              ) : null}
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>
                  {index + 1} / {entries.length}
                </span>
                <div className="flex gap-2">
                  <button onClick={onPrev} className="px-3 py-1.5 rounded bg-gray-100 hover:bg-gray-200">Prev</button>
                  <button onClick={onNext} className="px-3 py-1.5 rounded bg-gray-100 hover:bg-gray-200">Next</button>
                </div>
              </div>
            </div>
            <button onClick={onClose} className="absolute top-2 right-2 px-2 py-1 rounded-full bg-white/80 hover:bg-white">✕</button>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default JournalModal;
