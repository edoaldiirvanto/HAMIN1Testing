'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Banner, Button, Card, Field, fieldInputClass } from '@/components/ui';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const text = await res.text();
      let data: { error?: string; redirectTo?: string } = {};
      try {
        data = JSON.parse(text);
      } catch {
        setError(`Server mengembalikan respons tidak valid (HTTP ${res.status}). Periksa konfigurasi DATABASE_URL di server.`);
        return;
      }
      if (!res.ok) {
        setError(data.error ?? `Gagal masuk (HTTP ${res.status}).`);
        return;
      }
      router.push(data.redirectTo ?? '/karyawan');
      router.refresh();
    } catch {
      setError('Tidak dapat terhubung ke server.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gradient-to-br from-deep-blue to-soft-blue p-gutter-md sm:p-gutter-lg">
      <div className="flex-1 flex items-center justify-center">
        <Card className="w-full max-w-md shadow-2xl">
          <div className="flex items-center gap-gutter-sm mb-gutter-lg">
            <div className="w-11 h-11 rounded-md bg-deep-blue text-white flex items-center justify-center font-headline text-title-lg">
              H
            </div>
            <div>
              <h1 className="font-headline text-headline-md text-light-on-surface">
                HPI Leave
              </h1>
              <p className="text-body-md text-light-on-surface-variant">
                PT Hutama Perdagangan Indonesia
              </p>
            </div>
          </div>

          {error ? (
            <Banner tone="error" title="Gagal Masuk" description={error} className="mb-gutter-md" />
          ) : null}

          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <Field id="email" label="Email Perusahaan" required>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                placeholder="nama@hpi.co.id"
                className={fieldInputClass}
              />
            </Field>

            <Field id="password" label="Kata Sandi" required>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                placeholder="Masukkan kata sandi"
                className={fieldInputClass}
              />
            </Field>

            <div className="flex justify-end">
              <Link href="/reset-password" className="text-label-sm text-light-primary hover:underline">
                Lupa kata sandi?
              </Link>
            </div>

            <Button type="submit" variant="primary" disabled={loading} className="w-full">
              {loading ? 'Memproses...' : 'Masuk'}
            </Button>
          </form>
        </Card>
      </div>

      <footer className="text-center text-label-sm text-white/90 py-gutter-sm">
        © 2026 PT Hutama Perdagangan Indonesia. Zona waktu: Asia/Jakarta (WIB).
      </footer>
    </div>
  );
}
