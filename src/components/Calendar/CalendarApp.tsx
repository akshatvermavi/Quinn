import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MonthGrid } from "./MonthGrid";
import JournalModal from "./JournalModal";
import { addMonths, getMonthKey } from "../../utils/dateUtils";
import { useJournalStore } from "../../hooks/useJournalStore";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Home, Plus, Search, User } from "lucide-react";
import { AddEntryForm } from "./AddQuickEntry";

const INITIAL_RANGE = 8; // months before/after today initially

const CalendarApp: React.FC = () => {
  const { entriesByDate, sortedEntries } = useJournalStore();
  const [months, setMonths] = useState<Date[]>(() => {
    const today = new Date();
    const arr: Date[] = [];
    for (let i = -INITIAL_RANGE; i <= INITIAL_RANGE; i++) {
      arr.push(addMonths(today, i));
    }
    return arr;
  });
  const [headerLabel, setHeaderLabel] = useState<string>("");

  const containerRef = useRef<HTMLDivElement | null>(null);
  const monthRefs = useRef<Map<string, HTMLElement>>(new Map());
  const topSentinelRef = useRef<HTMLDivElement | null>(null);
  const bottomSentinelRef = useRef<HTMLDivElement | null>(null);

  const [selectedEntryId, setSelectedEntryId] = useState<string | null>(null);

  const attachMonthRef = useCallback((el: HTMLDivElement | null) => {
    if (!el) return;
    const key = el.dataset.monthkey!;
    monthRefs.current.set(key, el);
  }, []);

  // IntersectionObserver to compute which month is most visible
  useEffect(() => {
    if (!containerRef.current) return;
    const root = containerRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        // find the month section with max intersection ratio
        const best = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (best?.target) {
          const key = (best.target as HTMLElement).dataset.monthkey!;
          const d = months.find((m) => getMonthKey(m) === key);
          if (d) setHeaderLabel(d.toLocaleDateString(undefined, { month: "long", year: "numeric" }));
        }
      },
      { root, threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    // observe current month nodes
    for (const d of months) {
      const key = getMonthKey(d);
      const el = monthRefs.current.get(key);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [months]);

  // Infinite load using sentinels
  useEffect(() => {
    if (!containerRef.current) return;
    const root = containerRef.current;

    const loadMoreTop = () => {
      const first = months[0];
      const add: Date[] = [];
      for (let i = 12; i >= 1; i--) add.push(addMonths(first, -i));
      setMonths((prev) => [...add, ...prev].slice(0, 48)); // cap length
    };
    const loadMoreBottom = () => {
      const last = months[months.length - 1];
      const add: Date[] = [];
      for (let i = 1; i <= 12; i++) add.push(addMonths(last, i));
      setMonths((prev) => [...prev, ...add].slice(-48)); // cap length
    };

    const topObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) loadMoreTop();
        });
      },
      { root, rootMargin: "2000px 0px 0px 0px", threshold: 0 }
    );
    const bottomObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) loadMoreBottom();
        });
      },
      { root, rootMargin: "0px 0px 2000px 0px", threshold: 0 }
    );

    if (topSentinelRef.current) topObserver.observe(topSentinelRef.current);
    if (bottomSentinelRef.current) bottomObserver.observe(bottomSentinelRef.current);
    return () => {
      topObserver.disconnect();
      bottomObserver.disconnect();
    };
  }, [months.length]);

  const onEntryClick = useCallback((_dateISO: string, id?: string) => {
    if (id) setSelectedEntryId(id);
  }, []);

  const selectedIndex = useMemo(() => {
    if (!selectedEntryId) return -1;
    return sortedEntries.findIndex((e) => e.id === selectedEntryId);
  }, [selectedEntryId, sortedEntries]);

  const closeModal = useCallback(() => setSelectedEntryId(null), []);
  const gotoPrev = useCallback(() => {
    if (selectedIndex > 0) setSelectedEntryId(sortedEntries[selectedIndex - 1].id);
  }, [selectedIndex, sortedEntries]);
  const gotoNext = useCallback(() => {
    if (selectedIndex >= 0 && selectedIndex < sortedEntries.length - 1)
      setSelectedEntryId(sortedEntries[selectedIndex + 1].id);
  }, [selectedIndex, sortedEntries]);

  // keyboard navigation for modal
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!selectedEntryId) return;
      if (e.key === "ArrowLeft") gotoPrev();
      if (e.key === "ArrowRight") gotoNext();
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedEntryId, gotoPrev, gotoNext, closeModal]);

  const [activeTab, setActiveTab] = useState<"home" | "search" | "add" | "calendar" | "profile">("calendar");

  const [showAdd, setShowAdd] = useState(false);

  return (
    <div className="h-dvh flex flex-col">
      <header className="sticky top-0 z-10 backdrop-blur bg-white/70 border-b [padding-top:env(safe-area-inset-top)]">
        <div className="max-w-5xl mx-auto px-3 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between">
          <div className="h-7 md:h-8 overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.h1
                key={headerLabel}
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -16, opacity: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
                className="text-base md:text-2xl font-semibold"
              >
                {activeTab === "calendar" ? headerLabel || "Calendar" : activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
              </motion.h1>
            </AnimatePresence>
          </div>
        </div>
      </header>

      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto overflow-x-hidden [padding-bottom:env(safe-area-inset-bottom)] pb-20 [touch-action:pan-y] overscroll-y-contain"
      >
        {activeTab === "calendar" ? (
          <>
            <div ref={topSentinelRef} />
            <div className="max-w-5xl mx-auto p-2 sm:p-3 md:p-4 space-y-2.5 sm:space-y-3 md:space-y-4">
              {months.map((m) => (
                <MonthGrid
                  key={getMonthKey(m)}
                  month={m}
                  attachRef={attachMonthRef}
                  entriesByDate={entriesByDate}
                  onEntryClick={onEntryClick}
                />
              ))}
            </div>
            <div ref={bottomSentinelRef} />
          </>
        ) : (
          <div className="max-w-xl mx-auto p-6 text-center text-gray-500">
            {activeTab === "home" && <p>Home is under construction.</p>}
            {activeTab === "search" && <p>Search is under construction.</p>}
            {activeTab === "profile" && <p>Profile is under construction.</p>}
          </div>
        )}
      </div>

      {activeTab === "calendar" && (
        <button
          onClick={() => setShowAdd(true)}
          className="fixed z-20 h-14 w-14 rounded-full bg-[#2196F3] text-white shadow-xl flex items-center justify-center hover:bg-[#1e88e5] active:scale-95 right-4 sm:right-6 bottom-20"
          aria-label="Add entry"
        >
          <Plus size={28} />
        </button>
      )}

      {/* Bottom Nav */}
      <nav className="sticky bottom-0 z-10 bg-white/95 backdrop-blur border-t [padding-bottom:env(safe-area-inset-bottom)]">
        <div className="max-w-5xl mx-auto grid grid-cols-5 h-14">
          <button aria-disabled className="pointer-events-none text-gray-700/80 flex items-center justify-center">
            <Home size={22} />
          </button>
          <button aria-disabled className="pointer-events-none text-gray-700/80 flex items-center justify-center">
            <Search size={22} />
          </button>
          <button aria-disabled className="pointer-events-none text-gray-400 flex items-center justify-center">
            <Plus size={22} />
          </button>
          <button className="text-[#2196F3] flex items-center justify-center">
            <Calendar size={22} />
          </button>
          <button aria-disabled className="pointer-events-none text-gray-700/80 flex items-center justify-center">
            <User size={22} />
          </button>
        </div>
      </nav>

      {selectedIndex >= 0 && (
        <JournalModal
          entries={sortedEntries}
          index={selectedIndex}
          onClose={closeModal}
          onPrev={gotoPrev}
          onNext={gotoNext}
        />
      )}

      {/* Add Entry Modal */}
      <AnimatePresence>
        {showAdd && (
          <motion.div className="fixed inset-0 z-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/50" onClick={() => setShowAdd(false)} />
            <div className="relative max-w-md mx-auto p-3 [padding:env(safe-area-inset)]">
              <motion.div
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 24, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="bg-white rounded-2xl shadow-xl p-4"
              >
                <h3 className="text-lg font-semibold mb-3">Add Journal Entry</h3>
                <AddEntryForm onClose={() => setShowAdd(false)} />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CalendarApp;
