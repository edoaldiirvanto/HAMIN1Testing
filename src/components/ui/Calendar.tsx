import React from 'react';

export type CalendarEventType = 'cuti' | 'libur-nasional' | 'libur-perusahaan' | 'agenda' | 'tutup';

export interface CalendarEvent {
  id: string;
  day: number;
  label: string;
  type: CalendarEventType;
}

const EVENT_CLASSES: Record<CalendarEventType, string> = {
  cuti: 'bg-blue-container text-on-blue-container',
  'libur-nasional': 'bg-light-error-container text-light-on-error-container',
  'libur-perusahaan': 'bg-purple-container text-on-purple-container',
  agenda: 'bg-success-container text-on-success-container',
  tutup: 'bg-light-surface-container-high text-light-on-surface',
};

const DAYS_OF_WEEK = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

export interface CalendarProps {
  monthLabel: string;
  daysInMonth: number;
  startOffset: number; // 0 = Senin, 6 = Minggu
  todayDay?: number;
  events?: CalendarEvent[];
}

export function Calendar({
  monthLabel,
  daysInMonth,
  startOffset,
  todayDay,
  events = [],
}: CalendarProps) {
  const cells: (number | null)[] = [
    ...Array.from({ length: startOffset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="bg-white rounded-lg border border-light-outline-variant/60 shadow-sm p-gutter-md sm:p-gutter-lg">
      <div className="flex items-center justify-between mb-gutter-md">
        <h3 className="font-title text-title-lg text-light-on-surface">{monthLabel}</h3>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[36rem]">
          <div className="grid grid-cols-7 gap-1 mb-1">
            {DAYS_OF_WEEK.map((day, idx) => (
              <div
                key={day}
                className={`py-2 text-center text-label-sm uppercase ${
                  idx >= 5 ? 'text-light-error' : 'text-light-on-surface-variant'
                }`}
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {cells.map((day, idx) => {
              if (day === null) {
                return (
                  <div
                    key={`empty-${idx}`}
                    className="min-h-[4.5rem] rounded bg-light-surface-container-low/40 p-1.5"
                  />
                );
              }
              const dayEvents = events.filter((e) => e.day === day);
              const isToday = day === todayDay;
              return (
                <div
                  key={day}
                  className="min-h-[4.5rem] rounded border border-light-outline-variant/40 p-1.5 flex flex-col gap-1"
                >
                  <span
                    className={`w-6 h-6 rounded-full inline-flex items-center justify-center text-label-sm tabular-nums ${
                      isToday
                        ? 'bg-deep-blue text-white'
                        : 'text-light-on-surface'
                    }`}
                  >
                    {day}
                  </span>
                  <div className="flex flex-col gap-0.5">
                    {dayEvents.map((ev) => (
                      <span
                        key={ev.id}
                        className={`rounded px-1.5 py-0.5 text-label-sm truncate ${EVENT_CLASSES[ev.type]}`}
                        title={ev.label}
                      >
                        {ev.label}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-gutter-md flex flex-wrap gap-gutter-md text-label-sm text-light-on-surface-variant">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-blue-container" aria-hidden="true" /> Cuti
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-light-error-container" aria-hidden="true" /> Libur Nasional
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-purple-container" aria-hidden="true" /> Libur Perusahaan
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-success-container" aria-hidden="true" /> Agenda
        </span>
      </div>
    </div>
  );
}
