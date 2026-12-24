import { PrismaClient, Role } from '@prisma/client';
import { hash } from '@node-rs/argon2';

const prisma = new PrismaClient();

async function main() {
  const defaultPassword = await hash('HpiDemo2026!', { algorithm: 2 }); // 2 = Argon2id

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

  await prisma.user.upsert({
    where: { email: 'karyawan@hpi.co.id' },
    update: {
      name: 'Siti Rahmawati',
      role: Role.KARYAWAN,
      departmentId: ops.id,
      managerId: atasan.id,
      isActive: true,
    },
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

  await prisma.user.upsert({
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

  await prisma.user.upsert({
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

  const configs = [
    { key: 'annual_leave_quota', value: '12', description: 'Kuota cuti tahunan default (hari kerja)' },
    { key: 'work_days', value: '1,2,3,4,5', description: 'Hari kerja (1=Senin .. 5=Jumat)' },
    { key: 'allow_carry_over', value: 'false', description: 'Izinkan carry over cuti tahunan' },
    { key: 'session_ttl_hours', value: '12', description: 'Durasi sesi login (jam)' },
  ];

  for (const cfg of configs) {
    await prisma.systemConfig.upsert({
      where: { key: cfg.key },
      update: { value: cfg.value, description: cfg.description },
      create: cfg,
    });
  }

  await seedLeaveData();
  console.log('Seed demo selesai.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

// Seed leave types & initial balances
export async function seedLeaveData() {
  const annual = await prisma.leaveType.upsert({
    where: { code: 'TAHUNAN' },
    update: { name: 'Cuti Tahunan', defaultQuota: 12, requiresAttachment: false },
    create: { code: 'TAHUNAN', name: 'Cuti Tahunan', defaultQuota: 12, requiresAttachment: false },
  });

  await prisma.leaveType.upsert({
    where: { code: 'SAKIT' },
    update: { name: 'Cuti Sakit', defaultQuota: 14, requiresAttachment: true },
    create: { code: 'SAKIT', name: 'Cuti Sakit', defaultQuota: 14, requiresAttachment: true },
  });

  await prisma.leaveType.upsert({
    where: { code: 'PENTING' },
    update: { name: 'Cuti Alasan Penting', defaultQuota: 3, requiresAttachment: true },
    create: { code: 'PENTING', name: 'Cuti Alasan Penting', defaultQuota: 3, requiresAttachment: true },
  });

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

  await prisma.holiday.upsert({
    where: { date: new Date('2026-08-17T00:00:00.000Z') },
    update: { name: 'Hari Kemerdekaan RI', type: 'NASIONAL' },
    create: { date: new Date('2026-08-17T00:00:00.000Z'), name: 'Hari Kemerdekaan RI', type: 'NASIONAL' },
  });
}
