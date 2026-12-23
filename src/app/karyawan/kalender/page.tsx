'use client';

import React, { useEffect, useState } from 'react';
import { AppShell, Calendar, type CalendarEvent } from '@/components/ui';

export default function KalenderPerusahaanPage() {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const startOffset = firstDay === 0 ? 6 : firstDay - 1;
  const monthLabel = now.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });

  useEffect(() => {
    fetch('/api/calendar')
      .then((r) => r.json())
      .then((d) => {
        const list: CalendarEvent[] = [];
        for (const h of d.holidays ?? []) {
          const dt = new Date(h.date);
          if (dt.getUTCFullYear() === year && dt.getUTCMonth() === month) {
            list.push({
              id: `h-${h.id}`,
              day: dt.getUTCDate(),
              label: h.name,
              type: h.type === 'PERUSAHAAN' ? 'libur-perusahaan' : 'libur-nasional',
            });
          }
        }
        for (const l of d.approvedLeaves ?? []) {
          const dt = new Date(l.startDate);
          if (dt.getUTCFullYear() === year && dt.getUTCMonth() === month) {
            list.push({
              id: `l-${l.id}`,
              day: dt.getUTCDate(),
              label: l.user.name,
              type: 'cuti',
            });
          }
        }
        setEvents(list);
      })
      .catch(() => {});
  }, [year, month]);

  return (
    <AppShell
      role="karyawan"
      title="Kalender Perusahaan"
      subtitle="Jadwal hari libur dan cuti karyawan (tanpa alasan cuti demi privasi)"
    >
      <Calendar
        monthLabel={monthLabel}
        daysInMonth={daysInMonth}
        startOffset={startOffset}
        todayDay={now.getDate()}
        events={events}
      />
    </AppShell>
  );
}
