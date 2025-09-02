import {
    startOfMonth,
    daysInMonth,
    getWeekdayIndex,
    getMonthLabel,
    getMonthKey,
    fmtISODate,
    WEEK_START,
  } from "../../utils/dateUtils";  
  import { DayEntries } from "./DayEntries";
  
  export function MonthGrid({
    month,
    attachRef,
    entriesByDate,
    onEntryClick,
  }: {
    month: Date;
    attachRef: (el: HTMLDivElement | null) => void;
    entriesByDate: Map<string, any[]>;
    onEntryClick: (dateISO: string, id?: string) => void;
  }) {
    const first = startOfMonth(month);
    const total = daysInMonth(month);
    const startOffset = getWeekdayIndex(first);
    const days: (Date | null)[] = [];
  
    for (let i = 0; i < startOffset; i++) days.push(null);
    for (let d = 1; d <= total; d++)
      days.push(new Date(month.getFullYear(), month.getMonth(), d));
    while (days.length % 7 !== 0) days.push(null);
  
    const label = getMonthLabel(month);
    const monthKey = getMonthKey(month);
  
    return (
      <section
        data-monthkey={monthKey}
        ref={attachRef}
        className="rounded-xl md:rounded-2xl border border-gray-200 bg-white shadow-sm"
      >
        <div className="px-3 sm:px-4 py-2.5 sm:py-3 border-b flex items-center justify-between">
          <h2 className="text-sm sm:text-base md:text-lg font-medium">{label}</h2>
        </div>
  
        <div className="grid grid-cols-7 gap-px bg-gray-200 text-[10px] sm:text-xs md:text-sm">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
            .slice(WEEK_START)
            .concat(["Sun"].slice(0, WEEK_START))
            .map((w) => (
              <div
                key={w}
                className="bg-gray-50 py-1.5 sm:py-2 text-center font-medium text-gray-600"
              >
                {w}
              </div>
            ))}
        </div>
  
        <div className="grid grid-cols-7 gap-px bg-gray-200">
          {days.map((d, i) => (
            <div key={i} className="bg-white min-h-[70px] sm:min-h-[84px] md:min-h-[112px] p-1">
              {d && (
                <div className="flex flex-col h-full">
                  <div className="text-[10px] sm:text-[11px] md:text-xs text-gray-500 mb-0.5 sm:mb-1">
                    {d.getDate()}
                  </div>
                  <DayEntries
                    entries={entriesByDate.get(fmtISODate(d)) || []}
                    onClick={(id?: string) => onEntryClick(fmtISODate(d), id)}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    );
  }
  