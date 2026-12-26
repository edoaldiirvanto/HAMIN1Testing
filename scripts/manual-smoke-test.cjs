const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright-core');

const BASE_URL = 'http://localhost:3000';
const SCREENSHOT_DIR = path.join(__dirname, '..', 'docs', 'qa-screenshots');
fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

async function shot(page, name) {
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, `${name}.png`), fullPage: true });
}

async function login(page, email, password) {
  await page.goto(`${BASE_URL}/login`, { waitUntil: 'networkidle' });
  await page.fill('#email', email);
  await page.fill('#password', password);
  await Promise.all([
    page.waitForURL((u) => !u.pathname.endsWith('/login'), { timeout: 15000 }),
    page.click('button[type="submit"]'),
  ]);
  await page.waitForLoadState('networkidle');
}

async function logout(page) {
  const btn = page.locator('button:has-text("Keluar")').first();
  if (await btn.isVisible()) {
    await Promise.all([
      page.waitForURL((u) => u.pathname.endsWith('/login'), { timeout: 10000 }),
      btn.click(),
    ]);
  } else {
    await page.goto(`${BASE_URL}/login`, { waitUntil: 'networkidle' });
  }
}

async function run() {
  const browser = await chromium.connectOverCDP('http://localhost:9222');
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  const consoleErrors = [];
  const networkErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('response', (res) => {
    if (res.status() >= 500) networkErrors.push(`${res.status()} ${res.url()}`);
  });

  const results = [];
  const pass = (name, detail) => results.push({ name, status: 'LULUS', detail });
  const fail = (name, detail) => results.push({ name, status: 'GAGAL', detail });

  try {
    // 1. Karyawan: Login, Dashboard, Ajukan Cuti Tahunan, Riwayat
    try {
      await login(page, 'karyawan@hpi.co.id', 'HpiDemo2026!');
      await page.waitForSelector('h1');
      await shot(page, '01-karyawan-dashboard');

      await page.goto(`${BASE_URL}/karyawan/ajukan`, { waitUntil: 'networkidle' });
      await page.fill('#start-date', '2027-02-01');
      await page.fill('#end-date', '2027-02-02');
      await page.fill('#reason', 'Smoke test browser');
      await Promise.all([
        page.waitForURL((u) => u.pathname.includes('/karyawan/riwayat'), { timeout: 15000 }),
        page.click('button[type="submit"]'),
      ]);
      await page.waitForLoadState('networkidle');
      await shot(page, '01-karyawan-riwayat');
      pass('1. Karyawan Ajukan Cuti', 'Berhasil login, ajukan cuti 2027-02-01..2027-02-02, dan masuk ke riwayat.');
    } catch (e) {
      fail('1. Karyawan Ajukan Cuti', e.message);
    }

    // 2. Atasan: Notifikasi, Persetujuan, Detail, Setuju
    try {
      await logout(page);
      await login(page, 'atasan@hpi.co.id', 'HpiDemo2026!');
      await page.goto(`${BASE_URL}/atasan/notifikasi`, { waitUntil: 'networkidle' });
      await shot(page, '02-atasan-notifikasi');

      await page.goto(`${BASE_URL}/atasan/persetujuan`, { waitUntil: 'networkidle' });
      await page.locator('button:has-text("Detail")').first().click();
      await page.waitForSelector('[role="dialog"]');
      await shot(page, '02-atasan-detail-modal');
      await page.click('button[aria-label="Tutup dialog"]');

      await page.locator('button:has-text("Setuju")').first().click();
      await page.waitForTimeout(1000);
      await shot(page, '02-atasan-setelah-setuju');
      pass('2. Atasan Persetujuan', 'Notifikasi tampil, modal Detail terbuka, pengajuan disetujui.');
    } catch (e) {
      fail('2. Atasan Persetujuan', e.message);
    }

    // 3. HRD: Validasi, Detail, Setuju & Finalisasi
    try {
      await logout(page);
      await login(page, 'hrd@hpi.co.id', 'HpiDemo2026!');
      await page.goto(`${BASE_URL}/hrd/validasi`, { waitUntil: 'networkidle' });
      await page.locator('button:has-text("Detail")').first().click();
      await page.waitForSelector('[role="dialog"]');
      await shot(page, '03-hrd-detail-modal');
      await page.click('button[aria-label="Tutup dialog"]');

      await page.locator('button:has-text("Setuju & Finalisasi")').first().click();
      await page.waitForTimeout(1000);
      await shot(page, '03-hrd-setelah-finalisasi');
      pass('3. HRD Validasi Final', 'Modal Detail terbuka dan pengajuan disetujui final.');
    } catch (e) {
      fail('3. HRD Validasi Final', e.message);
    }

    // 4. Karyawan: Saldo, Riwayat + Timeline, Notifikasi, Kalender
    try {
      await logout(page);
      await login(page, 'karyawan@hpi.co.id', 'HpiDemo2026!');
      await page.goto(`${BASE_URL}/karyawan/saldo`, { waitUntil: 'networkidle' });
      await shot(page, '04-karyawan-saldo');
      await page.goto(`${BASE_URL}/karyawan/riwayat`, { waitUntil: 'networkidle' });
      await page.locator('button:has-text("Detail")').first().click();
      await page.waitForSelector('[role="dialog"]');
      await shot(page, '04-karyawan-detail-timeline');
      await page.click('button[aria-label="Tutup dialog"]');
      await page.goto(`${BASE_URL}/karyawan/notifikasi`, { waitUntil: 'networkidle' });
      await shot(page, '04-karyawan-notifikasi');
      await page.goto(`${BASE_URL}/karyawan/kalender`, { waitUntil: 'networkidle' });
      await shot(page, '04-karyawan-kalender');
      pass('4. Karyawan Verifikasi Pasca-Approval', 'Saldo, riwayat timeline, notifikasi, dan kalender tampil.');
    } catch (e) {
      fail('4. Karyawan Verifikasi Pasca-Approval', e.message);
    }

    // 5. Admin: Dashboard, Pengguna, Audit
    try {
      await logout(page);
      await login(page, 'admin@hpi.co.id', 'HpiDemo2026!');
      await shot(page, '05-admin-dashboard');
      await page.goto(`${BASE_URL}/admin/pengguna`, { waitUntil: 'networkidle' });
      await shot(page, '05-admin-pengguna');
      await page.goto(`${BASE_URL}/admin/audit`, { waitUntil: 'networkidle' });
      await shot(page, '05-admin-audit');
      pass('5. Admin Portal', 'Dashboard, manajemen pengguna, dan audit log terbuka.');
    } catch (e) {
      fail('5. Admin Portal', e.message);
    }

    // 6. Manajemen: Laporan HRD & Proteksi Portal Admin
    try {
      await logout(page);
      await login(page, 'manajemen@hpi.co.id', 'HpiDemo2026!');
      await page.goto(`${BASE_URL}/hrd/laporan`, { waitUntil: 'networkidle' });
      await shot(page, '06-manajemen-laporan');
      await page.goto(`${BASE_URL}/admin`, { waitUntil: 'networkidle' });
      const currentUrl = page.url();
      if (currentUrl.includes('/hrd')) {
        pass('6. Manajemen & Proteksi Portal', `Laporan HRD terbuka; akses /admin diarahkan ke ${currentUrl}.`);
      } else {
        fail('6. Manajemen & Proteksi Portal', `Akses /admin tidak diarahkan ke /hrd (${currentUrl}).`);
      }
    } catch (e) {
      fail('6. Manajemen & Proteksi Portal', e.message);
    }

    // 7. Responsivitas 360px & Console/Network
    try {
      await page.setViewportSize({ width: 360, height: 800 });
      await page.goto(`${BASE_URL}/hrd/laporan`, { waitUntil: 'networkidle' });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      await shot(page, '07-mobile-360px');
      if (!overflow && consoleErrors.length === 0 && networkErrors.length === 0) {
        pass('7. Responsivitas & Console/Network', 'Tidak ada horizontal overflow di 360px, 0 console error, 0 network 5xx.');
      } else {
        fail('7. Responsivitas & Console/Network', `overflow=${overflow}, consoleErrors=${consoleErrors.length}, networkErrors=${networkErrors.length}`);
      }
    } catch (e) {
      fail('7. Responsivitas & Console/Network', e.message);
    }
  } finally {
    await context.close();
  }

  console.log(JSON.stringify({ results, consoleErrors, networkErrors }, null, 2));
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
