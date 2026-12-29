"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";

type Props = {
  value: Date | null;
  onChange: (date: Date) => void;
};

const weekDays = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

export function ModernCalendar({ value, onChange }: Props) {
  const today = useMemo(() => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    return date;
  }, []);
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));

  const days = useMemo(() => {
    const first = new Date(month.getFullYear(), month.getMonth(), 1);
    const start = new Date(first);
    start.setDate(first.getDate() - first.getDay());
    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(start);
      date.setDate(start.getDate() + index);
      return date;
    });
  }, [month]);

  const sameDay = (a: Date | null, b: Date) =>
    !!a &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  return (
    <div className="w-full">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="font-serif text-xl font-semibold capitalize text-[#17152c]">
          {month.toLocaleDateString("pt-AO", { month: "long", year: "numeric" })}
        </h3>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Mês anterior"
            onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#ddd8d2] text-[#17152c] hover:bg-[#17152c] hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Próximo mês"
            onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#ddd8d2] text-[#17152c] hover:bg-[#17152c] hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {weekDays.map((day) => (
          <span key={day} className="pb-2 text-[10px] font-bold uppercase tracking-widest text-[#9993a7]">
            {day}
          </span>
        ))}
        {days.map((date) => {
          const disabled =
            date < today || date.getDay() === 0 || date.getMonth() !== month.getMonth();
          const selected = sameDay(value, date);
          return (
            <button
              type="button"
              key={date.toISOString()}
              disabled={disabled}
              onClick={() => onChange(date)}
              className={`aspect-square rounded-full text-sm transition ${
                selected
                  ? "bg-[#c12b52] font-bold text-white shadow-[0_8px_20px_rgba(193,43,82,.25)]"
                  : disabled
                    ? "text-[#ccc7c1]"
                    : "text-[#29263d] hover:bg-[#eeeaf4]"
              }`}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
