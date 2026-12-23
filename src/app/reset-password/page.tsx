'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Banner, Button, Card, Field, fieldInputClass } from '@/components/ui';

export default function ResetPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'request', email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Gagal memproses permintaan.');
        return;
      }
      setMessage(data.message);
    } catch {
      setError('Tidak dapat terhubung ke server.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-deep-blue to-soft-blue p-gutter-md">
      <Card className="w-full max-w-md shadow-2xl">
        <Link href="/login" className="text-label-md text-light-primary hover:underline">
          ← Kembali ke Login
        </Link>
        <h1 className="font-headline text-headline-md text-light-on-surface mt-gutter-sm mb-gutter-md">
          Reset Kata Sandi
        </h1>

        {message ? <Banner tone="success" title="Permintaan Diterima" description={message} className="mb-gutter-md" /> : null}
        {error ? <Banner tone="error" title="Gagal" description={error} className="mb-gutter-md" /> : null}

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <Field id="reset-email" label="Email Perusahaan" required>
            <input
              id="reset-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@hpi.co.id"
              className={fieldInputClass}
            />
          </Field>
          <Button type="submit" variant="primary" disabled={loading} className="w-full">
            {loading ? 'Mengirim...' : 'Kirim Instruksi Reset'}
          </Button>
        </form>
      </Card>
    </div>
  );
}
