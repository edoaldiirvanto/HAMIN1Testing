import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { LeaveCategory, LeaveStatus, Role } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { calculateWorkingDays, computeBalanceFromLedger } from '@/lib/leave-calc';
import { ensureAnnualLeaveAllocation } from '@/lib/leave-balance';
import { uploadPrivateObject, validateAttachmentBatch } from '@/lib/s3';

export async function GET(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Tidak terautentikasi.' }, { status: 401 });
  }

  const scope = req.nextUrl.searchParams.get('scope') ?? 'own';

  if (scope === 'team' && user.role === Role.ATASAN) {
    const leaves = await prisma.leaveRequest.findMany({
      where: { managerId: user.id },
      include: {
        user: { select: { name: true, employeeId: true } },
        leaveType: { select: { name: true, code: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ leaves });
  }

  if (scope === 'all' && (user.role === Role.HRD || user.role === Role.MANAJEMEN)) {
    const leaves = await prisma.leaveRequest.findMany({
      include: {
        user: { select: { name: true, employeeId: true } },
        leaveType: { select: { name: true, code: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ leaves });
  }

  const leaves = await prisma.leaveRequest.findMany({
    where: { userId: user.id },
    include: {
      leaveType: { select: { name: true, code: true } },
      histories: { orderBy: { createdAt: 'asc' } },
      attachments: { select: { id: true, fileName: true, sizeBytes: true } },
    },
    orderBy: { createdAt: 'desc' },
  });
  return NextResponse.json({ leaves });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Tidak terautentikasi.' }, { status: 401 });
  }

  try {
    const contentType = req.headers.get('content-type') ?? '';
    let startDateStr = '';
    let endDateStr = '';
    let reason = '';
    let submitNow = true;
    let category: LeaveCategory = LeaveCategory.TAHUNAN;
    let maternityMonths: number | null = null;
    const files: File[] = [];

    if (contentType.includes('multipart/form-data')) {
      const form = await req.formData();
      startDateStr = String(form.get('startDate') ?? '');
      endDateStr = String(form.get('endDate') ?? '');
      reason = String(form.get('reason') ?? '');
      submitNow = String(form.get('submitNow') ?? 'true') === 'true';
      const rawCat = String(form.get('category') ?? 'TAHUNAN');
      if (rawCat === 'IZIN_SAKIT' || rawCat === 'MELAHIRKAN') {
        category = rawCat;
      }
      const rawMonths = form.get('maternityMonths');
      if (rawMonths) {
        maternityMonths = Number(rawMonths);
      }
      for (const entry of form.getAll('files')) {
        if (entry instanceof File && entry.size > 0) {
          files.push(entry);
        }
      }
    } else {
      const body = await req.json();
      startDateStr = String(body.startDate ?? '');
      endDateStr = String(body.endDate ?? '');
      reason = String(body.reason ?? '');
      submitNow = body.submitNow !== false;
      if (body.category === 'IZIN_SAKIT' || body.category === 'MELAHIRKAN') {
        category = body.category;
      }
      if (typeof body.maternityMonths === 'number') {
        maternityMonths = body.maternityMonths;
      }
    }

    if (reason.trim().length < 3) {
      return NextResponse.json({ error: 'Alasan minimal 3 karakter.' }, { status: 400 });
    }

    const startDate = new Date(startDateStr);
    const endDate = new Date(endDateStr);
    if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime()) || endDate < startDate) {
      return NextResponse.json({ error: 'Rentang tanggal tidak valid.' }, { status: 400 });
    }

    if (category === LeaveCategory.IZIN_SAKIT && files.length === 0) {
      return NextResponse.json(
        { error: 'Surat keterangan dokter wajib dilampirkan untuk Izin Sakit.' },
        { status: 400 },
      );
    }

    if (category === LeaveCategory.MELAHIRKAN) {
      const employeeProfile = await prisma.user.findUnique({
        where: { id: user.id },
        select: { gender: true, maritalStatus: true },
      });
      if (![Role.KARYAWAN, Role.ATASAN, Role.HRD].includes(user.role) || employeeProfile?.gender !== 'PEREMPUAN' || employeeProfile?.maritalStatus !== 'MENIKAH') {
        return NextResponse.json(
          { error: 'Cuti Melahirkan hanya dapat diajukan oleh karyawan perempuan yang sudah menikah.' },
          { status: 403 },
        );
      }
      if (files.length === 0) {
        return NextResponse.json(
          { error: 'Surat keterangan dokter wajib dilampirkan untuk Cuti Melahirkan.' },
          { status: 400 },
        );
      }
      if (!maternityMonths || maternityMonths < 3 || maternityMonths > 6) {
        return NextResponse.json(
          { error: 'Durasi Cuti Melahirkan harus antara 3 sampai 6 bulan.' },
          { status: 400 },
        );
      }
    }

    if (files.length > 0) {
      const check = validateAttachmentBatch(
        files.map((f) => ({ name: f.name, type: f.type, size: f.size })),
      );
      if (!check.valid) {
        return NextResponse.json({ error: check.error }, { status: 400 });
      }
    }

    const holidays = await prisma.holiday.findMany({
      where: { date: { gte: startDate, lte: endDate } },
    });
    const workingDays = calculateWorkingDays(
      startDate,
      endDate,
      holidays.map((h) => h.date),
    );

    if (workingDays <= 0) {
      return NextResponse.json(
        { error: 'Rentang tanggal tidak memiliki hari kerja.' },
        { status: 400 },
      );
    }

    const overlap = await prisma.leaveRequest.findFirst({
      where: {
        userId: user.id,
        status: {
          in: [
            LeaveStatus.MENUNGGU_ATASAN,
            LeaveStatus.MENUNGGU_HRD,
            LeaveStatus.DISETUJUI,
            LeaveStatus.REVISI,
          ],
        },
        startDate: { lte: endDate },
        endDate: { gte: startDate },
      },
    });

    if (overlap) {
      return NextResponse.json(
        { error: `Tanggal bertabrakan dengan pengajuan ${overlap.requestNumber}.` },
        { status: 400 },
      );
    }

    const year = startDate.getUTCFullYear();
    const annualTypeId = await ensureAnnualLeaveAllocation(user.id, year);

    if (category === LeaveCategory.TAHUNAN && submitNow) {
      const ledgers = await prisma.leaveBalanceLedger.findMany({
        where: { userId: user.id, leaveTypeId: annualTypeId, year },
      });
      const balance = computeBalanceFromLedger(ledgers);
      if (balance < workingDays) {
        return NextResponse.json(
          { error: `Saldo Cuti Tahunan tidak mencukupi (tersedia ${balance} hari, butuh ${workingDays} hari).` },
          { status: 400 },
        );
      }
    }

    // Upload attachments to private S3 bucket
    const uploadedAttachments: Array<{
      fileName: string;
      mimeType: string;
      sizeBytes: number;
      storageKey: string;
    }> = [];

    for (const f of files) {
      const buf = Buffer.from(await f.arrayBuffer());
      const key = `leaves/${user.id}/${Date.now()}-${crypto.randomBytes(6).toString('hex')}-${f.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
      await uploadPrivateObject(key, buf, f.type);
      uploadedAttachments.push({
        fileName: f.name,
        mimeType: f.type,
        sizeBytes: f.size,
        storageKey: key,
      });
    }

    const status = submitNow ? LeaveStatus.MENUNGGU_ATASAN : LeaveStatus.DRAFT;
    const requestNumber = `CUTI-${year}-${String(Math.floor(1000 + Math.random() * 9000))}`;

    const created = await prisma.$transaction(async (tx) => {
      const leave = await tx.leaveRequest.create({
        data: {
          requestNumber,
          userId: user.id,
          leaveTypeId: annualTypeId,
          category,
          maternityMonths,
          startDate,
          endDate,
          workingDays,
          reason: reason.trim(),
          status,
          managerId: user.managerId,
        },
      });

      if (uploadedAttachments.length > 0) {
        await tx.leaveAttachment.createMany({
          data: uploadedAttachments.map((a) => ({
            leaveRequestId: leave.id,
            ...a,
          })),
        });
      }

      if (submitNow) {
        await tx.leaveApprovalHistory.create({
          data: {
            leaveRequestId: leave.id,
            actorId: user.id,
            action: 'DIAJUKAN',
          },
        });
        if (user.managerId) {
          const catLabel =
            category === LeaveCategory.IZIN_SAKIT
              ? 'Izin Sakit'
              : category === LeaveCategory.MELAHIRKAN
                ? 'Cuti Melahirkan'
                : 'Cuti Tahunan';
          await tx.notification.create({
            data: {
              userId: user.managerId,
              title: 'Pengajuan Cuti Baru',
              message: `${user.name} mengajukan ${catLabel} (${requestNumber}).`,
              link: '/atasan/persetujuan',
            },
          });
        }
      }

      await tx.auditLog.create({
        data: {
          actorId: user.id,
          action: submitNow ? 'LEAVE_SUBMIT' : 'LEAVE_DRAFT',
          targetType: 'LeaveRequest',
          targetId: leave.id,
          detail: { requestNumber, category, workingDays },
        },
      });

      return leave;
    });

    return NextResponse.json({ leave: created }, { status: 201 });
  } catch (err) {
    console.error('Create leave error:', err);
    const message =
      err instanceof Error && err.message.includes('Konfigurasi S3')
        ? err.message
        : 'Gagal membuat pengajuan cuti. Pastikan database sudah disinkronkan (prisma db push).';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
