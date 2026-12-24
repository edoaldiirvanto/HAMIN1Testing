import { HolidayType, LeaveStatus, PrismaClient, Role } from '@prisma/client';
import { hash } from '@node-rs/argon2';

const prisma = new PrismaClient();

async function main() {
  const defaultPassword = await hash('HpiDemo2026!', { algorithm: 2 }); // 2 = Argon2id

  // 1. Minimal 5 Departemen
  const ops = await prisma.department.upsert({
    where: { code: 'OPS' },
    update: { name: 'Operasional & Logistik' },
    create: { code: 'OPS', name: 'Operasional & Logistik' },
  });
  const hrdDept = await prisma.department.upsert({
    where: { code: 'HRD' },
    update: { name: 'Human Resources & GA' },
    create: { code: 'HRD', name: 'Human Resources & GA' },
  });
  const itDept = await prisma.department.upsert({
    where: { code: 'IT' },
    update: { name: 'Teknologi Informasi' },
    create: { code: 'IT', name: 'Teknologi Informasi' },
  });
  const finDept = await prisma.department.upsert({
    where: { code: 'FIN' },
    update: { name: 'Keuangan & Akuntansi' },
    create: { code: 'FIN', name: 'Keuangan & Akuntansi' },
  });
  const mktDept = await prisma.department.upsert({
    where: { code: 'MKT' },
    update: { name: 'Pemasaran & Penjualan' },
    create: { code: 'MKT', name: 'Pemasaran & Penjualan' },
  });

  // 2. Pengguna (5+ peran & anggota tim)
  const atasan = await prisma.user.upsert({
    where: { email: 'atasan@hpi.co.id' },
    update: { name: 'Budi Santoso', role: Role.ATASAN, departmentId: ops.id, isActive: true },
    create: {
      employeeId: 'HPI-0002',
      email: 'atasan@hpi.co.id',
      name: 'Budi Santoso',
      passwordHash: defaultPassword,
      role: Role.ATASAN,
      departmentId: ops.id,
    },
  });

  const karyawan1 = await prisma.user.upsert({
    where: { email: 'karyawan@hpi.co.id' },
    update: { name: 'Siti Rahmawati', role: Role.KARYAWAN, departmentId: ops.id, managerId: atasan.id, isActive: true },
    create: {
      employeeId: 'HPI-0001',
      email: 'karyawan@hpi.co.id',
      name: 'Siti Rahmawati',
      passwordHash: defaultPassword,
      role: Role.KARYAWAN,
      departmentId: ops.id,
      managerId: atasan.id,
    },
  });

  const karyawan2 = await prisma.user.upsert({
    where: { email: 'andi.kusuma@hpi.co.id' },
    update: { name: 'Andi Kusuma', role: Role.KARYAWAN, departmentId: ops.id, managerId: atasan.id, isActive: true },
    create: {
      employeeId: 'HPI-0006',
      email: 'andi.kusuma@hpi.co.id',
      name: 'Andi Kusuma',
      passwordHash: defaultPassword,
      role: Role.KARYAWAN,
      departmentId: ops.id,
      managerId: atasan.id,
    },
  });

  const karyawan3 = await prisma.user.upsert({
    where: { email: 'rina.melati@hpi.co.id' },
    update: { name: 'Rina Melati', role: Role.KARYAWAN, departmentId: finDept.id, managerId: atasan.id, isActive: true },
    create: {
      employeeId: 'HPI-0007',
      email: 'rina.melati@hpi.co.id',
      name: 'Rina Melati',
      passwordHash: defaultPassword,
      role: Role.KARYAWAN,
      departmentId: finDept.id,
      managerId: atasan.id,
    },
  });

  const karyawan4 = await prisma.user.upsert({
    where: { email: 'dimas.pratama@hpi.co.id' },
    update: { name: 'Dimas Pratama', role: Role.KARYAWAN, departmentId: mktDept.id, managerId: atasan.id, isActive: true },
    create: {
      employeeId: 'HPI-0008',
      email: 'dimas.pratama@hpi.co.id',
      name: 'Dimas Pratama',
      passwordHash: defaultPassword,
      role: Role.KARYAWAN,
      departmentId: mktDept.id,
      managerId: atasan.id,
    },
  });

  const hrdUser = await prisma.user.upsert({
    where: { email: 'hrd@hpi.co.id' },
    update: { name: 'Dewi Lestari', role: Role.HRD, departmentId: hrdDept.id, isActive: true },
    create: {
      employeeId: 'HPI-0003',
      email: 'hrd@hpi.co.id',
      name: 'Dewi Lestari',
      passwordHash: defaultPassword,
      role: Role.HRD,
      departmentId: hrdDept.id,
    },
  });

  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@hpi.co.id' },
    update: { name: 'Rizky Pratama', role: Role.ADMIN, departmentId: itDept.id, isActive: true },
    create: {
      employeeId: 'HPI-0004',
      email: 'admin@hpi.co.id',
      name: 'Rizky Pratama',
      passwordHash: defaultPassword,
      role: Role.ADMIN,
      departmentId: itDept.id,
    },
  });

  await prisma.user.upsert({
    where: { email: 'manajemen@hpi.co.id' },
    update: { name: 'Hendra Wijaya', role: Role.MANAJEMEN, departmentId: ops.id, isActive: true },
    create: {
      employeeId: 'HPI-0005',
      email: 'manajemen@hpi.co.id',
      name: 'Hendra Wijaya',
      passwordHash: defaultPassword,
      role: Role.MANAJEMEN,
      departmentId: ops.id,
    },
  });

  // 3. Minimal 5 Konfigurasi Sistem
  const configs = [
    { key: 'annual_leave_quota', value: '12', description: 'Kuota cuti tahunan default (hari kerja)' },
    { key: 'work_days', value: '1,2,3,4,5', description: 'Hari kerja (1=Senin .. 5=Jumat)' },
    { key: 'allow_carry_over', value: 'false', description: 'Izinkan carry over cuti tahunan' },
    { key: 'session_ttl_hours', value: '12', description: 'Durasi sesi login (jam)' },
    { key: 'timezone', value: 'Asia/Jakarta', description: 'Zona waktu resmi perusahaan' },
  ];
  for (const cfg of configs) {
    await prisma.systemConfig.upsert({
      where: { key: cfg.key },
      update: { value: cfg.value, description: cfg.description },
      create: cfg,
    });
  }

  // 4. Minimal 5 Jenis Cuti
  const annual = await prisma.leaveType.upsert({
    where: { code: 'TAHUNAN' },
    update: { name: 'Cuti Tahunan', defaultQuota: 12, requiresAttachment: false },
    create: { code: 'TAHUNAN', name: 'Cuti Tahunan', defaultQuota: 12, requiresAttachment: false },
  });
  const sick = await prisma.leaveType.upsert({
    where: { code: 'SAKIT' },
    update: { name: 'Cuti Sakit', defaultQuota: 14, requiresAttachment: true },
    create: { code: 'SAKIT', name: 'Cuti Sakit', defaultQuota: 14, requiresAttachment: true },
  });
  const important = await prisma.leaveType.upsert({
    where: { code: 'PENTING' },
    update: { name: 'Cuti Alasan Penting', defaultQuota: 3, requiresAttachment: true },
    create: { code: 'PENTING', name: 'Cuti Alasan Penting', defaultQuota: 3, requiresAttachment: true },
  });
  await prisma.leaveType.upsert({
    where: { code: 'MELAHIRKAN' },
    update: { name: 'Cuti Melahirkan', defaultQuota: 90, requiresAttachment: true },
    create: { code: 'MELAHIRKAN', name: 'Cuti Melahirkan', defaultQuota: 90, requiresAttachment: true },
  });
  await prisma.leaveType.upsert({
    where: { code: 'NIKAH' },
    update: { name: 'Cuti Menikah', defaultQuota: 3, requiresAttachment: true },
    create: { code: 'NIKAH', name: 'Cuti Menikah', defaultQuota: 3, requiresAttachment: true },
  });

  // 5. Alokasi Saldo Awal 2026 untuk semua user aktif
  const year = 2026;
  const users = await prisma.user.findMany({ where: { isActive: true } });
  for (const u of users) {
    const existing = await prisma.leaveBalanceLedger.findFirst({
      where: { userId: u.id, leaveTypeId: annual.id, year, reason: 'ALOKASI_AWAL' },
    });
    if (!existing) {
      await prisma.leaveBalanceLedger.create({
        data: {
          userId: u.id,
          leaveTypeId: annual.id,
          year,
          delta: annual.defaultQuota,
          reason: 'ALOKASI_AWAL',
        },
      });
    }
  }

  // 6. Minimal 5 Hari Libur
  const holidays = [
    { date: '2026-01-01T00:00:00.000Z', name: 'Tahun Baru Masehi', type: HolidayType.NASIONAL },
    { date: '2026-03-20T00:00:00.000Z', name: 'Hari Raya Idul Fitri', type: HolidayType.NASIONAL },
    { date: '2026-05-01T00:00:00.000Z', name: 'Hari Buruh Internasional', type: HolidayType.NASIONAL },
    { date: '2026-08-17T00:00:00.000Z', name: 'Hari Kemerdekaan RI', type: HolidayType.NASIONAL },
    { date: '2026-12-25T00:00:00.000Z', name: 'Hari Raya Natal', type: HolidayType.NASIONAL },
  ];
  for (const h of holidays) {
    await prisma.holiday.upsert({
      where: { date: new Date(h.date) },
      update: { name: h.name, type: h.type },
      create: { date: new Date(h.date), name: h.name, type: h.type },
    });
  }

  // 7. Minimal 5 Pengajuan Cuti (berbagai status, sinkron dengan ledger & histori)
  const sampleLeaves = [
    {
      requestNumber: 'CUTI-2026-1001',
      userId: karyawan1.id,
      leaveTypeId: annual.id,
      startDate: new Date('2026-11-02T00:00:00.000Z'),
      endDate: new Date('2026-11-04T00:00:00.000Z'),
      workingDays: 3,
      reason: 'Acara keluarga di luar kota',
      status: LeaveStatus.DISETUJUI,
      managerId: atasan.id,
      approvedAt: new Date('2026-10-25T09:00:00.000Z'),
    },
    {
      requestNumber: 'CUTI-2026-1002',
      userId: karyawan2.id,
      leaveTypeId: annual.id,
      startDate: new Date('2026-12-28T00:00:00.000Z'),
      endDate: new Date('2026-12-30T00:00:00.000Z'),
      workingDays: 3,
      reason: 'Cuti akhir tahun bersama keluarga',
      status: LeaveStatus.MENUNGGU_ATASAN,
      managerId: atasan.id,
    },
    {
      requestNumber: 'CUTI-2026-1003',
      userId: karyawan3.id,
      leaveTypeId: sick.id,
      startDate: new Date('2026-12-22T00:00:00.000Z'),
      endDate: new Date('2026-12-23T00:00:00.000Z'),
      workingDays: 2,
      reason: 'Istirahat sakit sesuai surat dokter',
      status: LeaveStatus.MENUNGGU_HRD,
      managerId: atasan.id,
      managerNote: 'Disetujui atasan, lanjut validasi HRD',
    },
    {
      requestNumber: 'CUTI-2026-1004',
      userId: karyawan4.id,
      leaveTypeId: important.id,
      startDate: new Date('2026-12-29T00:00:00.000Z'),
      endDate: new Date('2026-12-29T00:00:00.000Z'),
      workingDays: 1,
      reason: 'Mengurus dokumen kependudukan',
      status: LeaveStatus.REVISI,
      managerId: atasan.id,
      managerNote: 'Mohon lampirkan surat pengantar',
    },
    {
      requestNumber: 'CUTI-2026-1005',
      userId: karyawan1.id,
      leaveTypeId: annual.id,
      startDate: new Date('2027-01-04T00:00:00.000Z'),
      endDate: new Date('2027-01-05T00:00:00.000Z'),
      workingDays: 2,
      reason: 'Rencana cuti awal tahun',
      status: LeaveStatus.DRAFT,
      managerId: atasan.id,
    },
  ];

  for (const sl of sampleLeaves) {
    const existing = await prisma.leaveRequest.findUnique({ where: { requestNumber: sl.requestNumber } });
    if (!existing) {
      const created = await prisma.leaveRequest.create({ data: sl });
      if (sl.status === LeaveStatus.DISETUJUI) {
        await prisma.leaveBalanceLedger.create({
          data: {
            userId: sl.userId,
            leaveTypeId: sl.leaveTypeId,
            year: 2026,
            delta: -sl.workingDays,
            reason: 'PEMOTONGAN_CUTI',
            leaveRequestId: created.id,
          },
        });
        await prisma.leaveApprovalHistory.createMany({
          data: [
            { leaveRequestId: created.id, actorId: sl.userId, action: 'DIAJUKAN' },
            { leaveRequestId: created.id, actorId: atasan.id, action: 'APPROVE_MANAGER' },
            { leaveRequestId: created.id, actorId: hrdUser.id, action: 'DISETUJUI_HRD' },
          ],
        });
      }
    }
  }

  // 8. Minimal 5 Notifikasi
  const existingNotifs = await prisma.notification.count();
  if (existingNotifs === 0) {
    await prisma.notification.createMany({
      data: [
        { userId: karyawan1.id, title: 'Cuti Disetujui', message: 'Pengajuan CUTI-2026-1001 telah disetujui final oleh HRD.', link: '/karyawan/riwayat' },
        { userId: atasan.id, title: 'Persetujuan Menunggu', message: 'Andi Kusuma mengajukan cuti CUTI-2026-1002.', link: '/atasan/persetujuan' },
        { userId: hrdUser.id, title: 'Validasi HRD Menunggu', message: 'Rina Melati menunggu validasi HRD untuk CUTI-2026-1003.', link: '/hrd/validasi' },
        { userId: karyawan4.id, title: 'Perlu Revisi', message: 'Pengajuan CUTI-2026-1004 diminta revisi oleh Atasan.', link: '/karyawan/riwayat' },
        { userId: adminUser.id, title: 'Sistem Siap', message: 'Inisialisasi data demo HPI Leave Management selesai.', link: '/admin' },
      ],
    });
  }

  // 9. Minimal 5 Audit Log
  const existingAudits = await prisma.auditLog.count();
  if (existingAudits < 5) {
    await prisma.auditLog.createMany({
      data: [
        { actorId: adminUser.id, action: 'SYSTEM_SEED', targetType: 'System', detail: { info: 'Seed data awal' } },
        { actorId: karyawan1.id, action: 'LEAVE_SUBMIT', targetType: 'LeaveRequest', detail: { requestNumber: 'CUTI-2026-1001' } },
        { actorId: atasan.id, action: 'LEAVE_APPROVE_MANAGER', targetType: 'LeaveRequest', detail: { requestNumber: 'CUTI-2026-1001' } },
        { actorId: hrdUser.id, action: 'LEAVE_APPROVE_FINAL', targetType: 'LeaveRequest', detail: { requestNumber: 'CUTI-2026-1001' } },
        { actorId: adminUser.id, action: 'SYSTEM_CONFIG_INIT', targetType: 'SystemConfig', detail: { count: 5 } },
      ],
    });
  }

  console.log('Seed demo lengkap (minimal 5 data per entitas) selesai.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
