'use client';

import React, { useEffect, useState } from 'react';
import { AppShell, Badge, Button, Card } from '@/components/ui';

interface NotifRow {
  id: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export default function AtasanNotifikasiPage() {
  const [items, setItems] = useState<NotifRow[]>([]);

  async function load() {
    const res = await fetch('/api/notifications');
    if (res.ok) {
      const d = await res.json();
      setItems(d.notifications ?? []);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  return (
    <AppShell
      role="atasan"
      title="Notifikasi"
      subtitle="Pembaruan pengajuan cuti tim"
      headerAction={
        <Button
          variant="secondary"
          onClick={async () => {
            await fetch('/api/notifications', { method: 'PATCH', body: '{}' });
            await load();
          }}
        >
          Tandai Semua Dibaca
        </Button>
      }
    >
      <Card>
        {items.length === 0 ? (
          <p className="text-body-md text-light-on-surface-variant">Belum ada notifikasi baru.</p>
        ) : (
          <ul className="divide-y divide-light-outline-variant/40">
            {items.map((n) => (
              <li key={n.id} className="py-3 flex items-start justify-between gap-gutter-md">
                <div>
                  <p className="text-label-lg text-light-on-surface">{n.title}</p>
                  <p className="text-body-md text-light-on-surface-variant">{n.message}</p>
                </div>
                <Badge tone={n.isRead ? 'neutral' : 'blue'}>{n.isRead ? 'Dibaca' : 'Baru'}</Badge>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </AppShell>
  );
}
