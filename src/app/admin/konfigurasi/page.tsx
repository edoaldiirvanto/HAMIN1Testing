'use client';

import React, { useEffect, useState } from 'react';
import { AppShell, Banner, Button, Card, Field, fieldInputClass } from '@/components/ui';

interface ConfigItem {
  key: string;
  value: string;
  description: string | null;
}

type TabKey = 'umum' | 'keamanan' | 'backup';

export default function AdminKonfigurasiPage() {
  const [tab, setTab] = useState<TabKey>('umum');
  const [configs, setConfigs] = useState<ConfigItem[]>([]);
  const [savedMsg, setSavedMsg] = useState('');

  async function load() {
    const res = await fetch('/api/admin/config');
    if (res.ok) {
      const data = await res.json();
      setConfigs(data.configs ?? []);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  async function saveConfig(key: string, value: string) {
    setSavedMsg('');
    const res = await fetch('/api/admin/config', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key, value }),
    });
    if (res.ok) {
      setSavedMsg(`Konfigurasi ${key} berhasil disimpan.`);
      await load();
    }
  }

  return (
    <AppShell
      role="admin"
      title="Konfigurasi Sistem"
      subtitle="Pengaturan umum, keamanan sesi, dan pemeliharaan backup"
    >
      <div className="bg-white rounded-lg border border-light-outline-variant/60 p-1.5 inline-flex flex-wrap gap-1">
        {(
          [
            { id: 'umum', label: 'Umum & Kebijakan' },
            { id: 'keamanan', label: 'Keamanan & Sesi' },
            { id: 'backup', label: 'Backup & Pemeliharaan' },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`rounded px-4 py-2 text-label-md transition-colors duration-state-change ${
              tab === t.id
                ? 'bg-deep-blue text-white'
                : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {savedMsg ? <Banner tone="success" title="Tersimpan" description={savedMsg} /> : null}

      {tab === 'umum' ? (
        <Card className="flex flex-col gap-gutter-md">
          {configs.map((c) => (
            <div key={c.key} className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm items-end">
              <Field id={`cfg-${c.key}`} label={c.key} hint={c.description ?? undefined} className="sm:col-span-2">
                <input
                  id={`cfg-${c.key}`}
                  defaultValue={c.value}
                  onBlur={(e) => void saveConfig(c.key, e.target.value)}
                  className={fieldInputClass}
                />
              </Field>
              <Button variant="secondary" onClick={() => void saveConfig(c.key, c.value)}>
                Simpan
              </Button>
            </div>
          ))}
        </Card>
      ) : null}

      {tab === 'keamanan' ? (
        <Card>
          <h2 className="font-title text-title-lg text-light-on-surface mb-gutter-sm">
            Keamanan &amp; Sesi
          </h2>
          <p className="text-body-md text-light-on-surface-variant">
            Sesi menggunakan cookie httpOnly dengan token SHA-256 dan hashing kata sandi Argon2.
          </p>
        </Card>
      ) : null}

      {tab === 'backup' ? (
        <Card>
          <h2 className="font-title text-title-lg text-light-on-surface mb-gutter-sm">
            Backup &amp; Pemeliharaan
          </h2>
          <p className="text-body-md text-light-on-surface-variant">
            Gunakan `pg_dump` terjadwal untuk pencadangan database PostgreSQL sesuai panduan di README.
          </p>
        </Card>
      ) : null}
    </AppShell>
  );
}
