'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Banner, Button, Card, Field, fieldInputClass } from '@/components/ui';

type ResetMode = 'request' | 'confirm';

export default function ResetPasswordPage() {
  const [mode, setMode] = useState<ResetMode>('request');
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [demoToken, setDemoToken] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleRequest(e: React.FormEvent) {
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
      if (data.demoToken) {
        setDemoToken(data.demoToken);
      }
    } catch {
      setError('Tidak dapat terhubung ke server.');
    } finally {
      setLoading(false);
    }
  }

  async function handleConfirm(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setMessage('');

    if (newPassword.length < 8) {
      setError('Kata sandi baru minimal 8 karakter.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Konfirmasi kata sandi tidak cocok.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'confirm', token: token.trim(), newPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Gagal memperbarui kata sandi.');
        return;
      }
      setMessage(data.message ?? 'Kata sandi berhasil diperbarui. Silakan masuk dengan kata sandi baru.');
      setToken('');
      setNewPassword('');
      setConfirmPassword('');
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

        <div className="bg-light-surface-container-low rounded-lg p-1 flex gap-1 mb-gutter-md">
          <button
            type="button"
            aria-pressed={mode === 'request'}
            onClick={() => {
              setMode('request');
              setError('');
              setMessage('');
            }}
            className={`flex-1 rounded px-3 py-2 text-label-md transition-colors duration-state-change ${
              mode === 'request'
                ? 'bg-deep-blue text-white'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Minta Reset
          </button>
          <button
            type="button"
            aria-pressed={mode === 'confirm'}
            onClick={() => {
              setMode('confirm');
              setError('');
              setMessage('');
            }}
            className={`flex-1 rounded px-3 py-2 text-label-md transition-colors duration-state-change ${
              mode === 'confirm'
                ? 'bg-deep-blue text-white'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Konfirmasi Token
          </button>
        </div>

        {message ? (
          <Banner
            tone="success"
            title="Berhasil"
            description={message}
            className="mb-gutter-md"
          />
        ) : null}
        {demoToken ? (
          <Banner
            tone="info"
            title="Token Demo (Non-Production)"
            description={`Token: ${demoToken}`}
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setToken(demoToken);
                  setMode('confirm');
                  setError('');
                  setMessage('');
                }}
              >
                Gunakan Token
              </Button>
            }
            className="mb-gutter-md"
          />
        ) : null}
        {error ? (
          <Banner tone="error" title="Gagal" description={error} className="mb-gutter-md" />
        ) : null}

        {mode === 'request' ? (
          <form onSubmit={handleRequest} className="flex flex-col gap-gutter-md">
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
        ) : (
          <form onSubmit={handleConfirm} className="flex flex-col gap-gutter-md">
            <Field id="reset-token" label="Token Reset Sandi" required>
              <input
                id="reset-token"
                type="text"
                required
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Masukkan token reset"
                className={fieldInputClass}
              />
            </Field>
            <Field id="new-password" label="Kata Sandi Baru" required hint="Minimal 8 karakter">
              <input
                id="new-password"
                type="password"
                required
                minLength={8}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Minimal 8 karakter"
                className={fieldInputClass}
              />
            </Field>
            <Field id="confirm-password" label="Konfirmasi Kata Sandi Baru" required>
              <input
                id="confirm-password"
                type="password"
                required
                minLength={8}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Ulangi kata sandi baru"
                className={fieldInputClass}
              />
            </Field>
            <Button type="submit" variant="primary" disabled={loading} className="w-full">
              {loading ? 'Memproses...' : 'Simpan Kata Sandi Baru'}
            </Button>
          </form>
        )}
      </Card>
    </div>
  );
}
