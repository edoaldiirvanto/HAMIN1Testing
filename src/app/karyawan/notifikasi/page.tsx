'use client';

import React, { useEffect, useState } from 'react';
import { AppShell, Badge, Banner, Button, Card } from '@/components/ui';

interface NotifRow {
  id: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export default function NotifikasiPage() {
  const [items, setItems] = useState<NotifRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    setError('');
    try {
      const res = await fetch('/api/notifications');
      if (!res.ok) {
        setError('Gagal memuat notifikasi.');
        return;
      }
      const d = await res.json();
      setItems(d.notifications ?? []);
    } catch {
      setError('Tidak dapat terhubung ke server.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  return (
    <AppShell
      role="karyawan"
      title="Notifikasi"
      subtitle="Pembaruan status pengajuan dan persetujuan cuti"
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
      {error ? <Banner tone="error" title="Gagal" description={error} /> : null}

      <Card>
        {loading ? (
          <p className="text-body-md text-light-on-surface-variant">Memuat notifikasi...</p>
        ) : items.length === 0 ? (
          <p className="text-body-md text-light-on-surface-variant">Belum ada notifikasi baru.</p>
        ) : (
          <ul className="divide-y divide-light-outline-variant/40">
            {items.map((n) => (
              <li key={n.id} className="py-3 flex items-start justify-between gap-gutter-md">
                <div>
                  <p className="text-label-lg text-light-on-surface">{n.title}</p>
                  <p className="text-body-md text-light-on-surface-variant">{n.message}</p>
                  <p className="text-label-sm text-light-on-surface-variant mt-0.5">
                    {new Date(n.createdAt).toLocaleString('id-ID')}
                  </p>
                </div>
                <Badge tone={n.isRead ? 'neutral' : 'blue'}>
                  {n.isRead ? 'Dibaca' : 'Baru'}
                </Badge>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </AppShell>
  );
}
