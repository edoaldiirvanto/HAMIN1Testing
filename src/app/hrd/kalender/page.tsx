'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { AppShell, Button, Calendar, Card, Field, fieldInputClass, type CalendarEvent } from '@/components/ui';

export default function HrdKalenderPage() {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [date, setDate] = useState('');
  const [name, setName] = useState('');
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const startOffset = firstDay === 0 ? 6 : firstDay - 1;
  const monthLabel = now.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });

  const load = useCallback(async () => {
    const res = await fetch('/api/calendar');
    if (!res.ok) return;
    const d = await res.json();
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
        list.push({ id: `l-${l.id}`, day: dt.getUTCDate(), label: l.user.name, type: 'cuti' });
      }
    }
    setEvents(list);
  }, [year, month]);

  useEffect(() => {
    void load();
  }, [load]);

  async function addHoliday(e: React.FormEvent) {
    e.preventDefault();
    await fetch('/api/hrd/holidays', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ date, name, type: 'NASIONAL' }),
    });
    setDate('');
    setName('');
    await load();
  }

  return (
    <AppShell role="hrd" title="Kalender Perusahaan" subtitle="Kelola hari libur nasional/perusahaan dan pantau jadwal cuti">
      <Card>
        <form onSubmit={addHoliday} className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md items-end">
          <Field id="hol-date" label="Tanggal Libur" required>
            <input id="hol-date" type="date" required value={date} onChange={(e) => setDate(e.target.value)} className={fieldInputClass} />
          </Field>
          <Field id="hol-name" label="Keterangan Libur" required>
            <input id="hol-name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Tahun Baru" className={fieldInputClass} />
          </Field>
          <Button type="submit" variant="primary">Tambah Hari Libur</Button>
        </form>
      </Card>
      <Calendar monthLabel={monthLabel} daysInMonth={daysInMonth} startOffset={startOffset} todayDay={now.getDate()} events={events} />
    </AppShell>
  );
}
