import { NextRequest, NextResponse } from 'next/server';
import { LeaveStatus, Role } from '@prisma/client';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

const actionSchema = z.object({
  action: z.enum([
    'submit',
    'cancel',
    'approve_manager',
    'revise_manager',
    'reject_manager',
    'approve_hrd',
    'reject_hrd',
  ]),
  note: z.string().optional(),
});

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Tidak terautentikasi.' }, { status: 401 });
  }

  const body = await req.json();
  const parsed = actionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Aksi tidak valid.' }, { status: 400 });
  }

  const { action, note } = parsed.data;

  try {
    const result = await prisma.$transaction(async (tx) => {
      const leave = await tx.leaveRequest.findUnique({
        where: { id: params.id },
      });
      if (!leave) {
        return { status: 404, error: 'Pengajuan tidak ditemukan.' };
      }

      if (action === 'submit') {
        if (leave.userId !== user.id) return { status: 403, error: 'Bukan pemilik pengajuan.' };
        if (leave.status !== LeaveStatus.DRAFT && leave.status !== LeaveStatus.REVISI) {
          return { status: 400, error: 'Status pengajuan tidak dapat diajukan.' };
        }
        const updated = await tx.leaveRequest.update({
          where: { id: leave.id },
          data: { status: LeaveStatus.MENUNGGU_ATASAN },
        });
        await tx.leaveApprovalHistory.create({
          data: { leaveRequestId: leave.id, actorId: user.id, action: 'DIAJUKAN', note },
        });
        if (leave.managerId) {
          await tx.notification.create({
            data: {
              userId: leave.managerId,
              title: 'Pengajuan Cuti Baru',
              message: `${user.name} mengajukan cuti (${leave.requestNumber}).`,
              link: '/atasan/persetujuan',
            },
          });
        }
        return { status: 200, leave: updated };
      }

      if (action === 'cancel') {
        if (leave.userId !== user.id) return { status: 403, error: 'Bukan pemilik pengajuan.' };
        if (
          leave.status === LeaveStatus.DIBATALKAN ||
          leave.status === LeaveStatus.DITOLAK_ATASAN ||
          leave.status === LeaveStatus.DITOLAK_HRD
        ) {
          return { status: 400, error: 'Pengajuan sudah tidak aktif.' };
        }

        const updated = await tx.leaveRequest.update({
          where: { id: leave.id },
          data: { status: LeaveStatus.DIBATALKAN },
        });

        // If previously approved & Cuti Tahunan, create a correction ledger entry (only once)
        if (leave.status === LeaveStatus.DISETUJUI && leave.category === 'TAHUNAN') {
          const alreadyCorrected = await tx.leaveBalanceLedger.findFirst({
            where: { leaveRequestId: leave.id, reason: 'KOREKSI_PEMBATALAN' },
          });
          if (!alreadyCorrected) {
            await tx.leaveBalanceLedger.create({
              data: {
                userId: leave.userId,
                leaveTypeId: leave.leaveTypeId,
                year: leave.startDate.getUTCFullYear(),
                delta: leave.workingDays,
                reason: 'KOREKSI_PEMBATALAN',
                leaveRequestId: leave.id,
              },
            });
          }
        }

        await tx.leaveApprovalHistory.create({
          data: { leaveRequestId: leave.id, actorId: user.id, action: 'DIBATALKAN', note },
        });
        if (leave.status === LeaveStatus.MENUNGGU_ATASAN && leave.managerId) {
          await tx.notification.create({
            data: {
              userId: leave.managerId,
              title: 'Pengajuan Dibatalkan',
              message: `Pengajuan ${leave.requestNumber} telah dibatalkan oleh karyawan.`,
              link: '/atasan/riwayat',
            },
          });
        } else if (leave.status === LeaveStatus.MENUNGGU_HRD || leave.status === LeaveStatus.DISETUJUI) {
          const hrdUsers = await tx.user.findMany({
            where: { role: Role.HRD, isActive: true },
            select: { id: true },
          });
          if (hrdUsers.length > 0) {
            await tx.notification.createMany({
              data: hrdUsers.map((h) => ({
                userId: h.id,
                title: 'Pengajuan Dibatalkan',
                message: `Pengajuan ${leave.requestNumber} telah dibatalkan oleh karyawan.`,
                link: '/hrd/pengajuan',
              })),
            });
          }
        }
        return { status: 200, leave: updated };
      }

      if (action === 'approve_manager' || action === 'revise_manager' || action === 'reject_manager') {
        if (user.role !== Role.ATASAN || leave.managerId !== user.id) {
          return { status: 403, error: 'Hanya atasan terkait yang berwenang.' };
        }
        if (leave.status !== LeaveStatus.MENUNGGU_ATASAN) {
          return { status: 400, error: 'Pengajuan tidak dalam status Menunggu Atasan.' };
        }
        const nextStatus =
          action === 'approve_manager'
            ? LeaveStatus.MENUNGGU_HRD
            : action === 'revise_manager'
              ? LeaveStatus.REVISI
              : LeaveStatus.DITOLAK_ATASAN;

        const updated = await tx.leaveRequest.update({
          where: { id: leave.id },
          data: { status: nextStatus, managerNote: note ?? null },
        });
        await tx.leaveApprovalHistory.create({
          data: { leaveRequestId: leave.id, actorId: user.id, action: action.toUpperCase(), note },
        });
        if (action === 'approve_manager') {
          const hrdUsers = await tx.user.findMany({
            where: { role: Role.HRD, isActive: true },
            select: { id: true },
          });
          if (hrdUsers.length > 0) {
            await tx.notification.createMany({
              data: hrdUsers.map((h) => ({
                userId: h.id,
                title: 'Validasi HRD Menunggu',
                message: `Pengajuan ${leave.requestNumber} telah disetujui Atasan dan menunggu validasi HRD.`,
                link: '/hrd/validasi',
              })),
            });
          }
        } else {
          await tx.notification.create({
            data: {
              userId: leave.userId,
              title: action === 'revise_manager' ? 'Pengajuan Perlu Revisi' : 'Pengajuan Ditolak Atasan',
              message:
                action === 'revise_manager'
                  ? `Pengajuan ${leave.requestNumber} diminta revisi oleh Atasan.`
                  : `Pengajuan ${leave.requestNumber} ditolak oleh Atasan.`,
              link: '/karyawan/riwayat',
            },
          });
        }
        return { status: 200, leave: updated };
      }

      if (action === 'approve_hrd' || action === 'reject_hrd') {
        if (user.role !== Role.HRD) {
          return { status: 403, error: 'Hanya HRD yang berwenang memvalidasi.' };
        }
        if (leave.status !== LeaveStatus.MENUNGGU_HRD) {
          return { status: 400, error: 'Pengajuan tidak dalam status Menunggu HRD.' };
        }

        if (action === 'reject_hrd') {
          const updated = await tx.leaveRequest.update({
            where: { id: leave.id },
            data: { status: LeaveStatus.DITOLAK_HRD, hrdNote: note ?? null },
          });
          await tx.leaveApprovalHistory.create({
            data: { leaveRequestId: leave.id, actorId: user.id, action: 'DITOLAK_HRD', note },
          });
          await tx.notification.create({
            data: {
              userId: leave.userId,
              title: 'Pengajuan Ditolak HRD',
              message: `Pengajuan ${leave.requestNumber} ditolak oleh HRD.`,
              link: '/karyawan/riwayat',
            },
          });
          return { status: 200, leave: updated };
        }

        // Final HRD approval: deduct balance idempotently
        const updated = await tx.leaveRequest.update({
          where: { id: leave.id },
          data: {
            status: LeaveStatus.DISETUJUI,
            hrdNote: note ?? null,
            approvedAt: new Date(),
          },
        });

        if (leave.category === 'TAHUNAN') {
          const existingDeduction = await tx.leaveBalanceLedger.findFirst({
            where: { leaveRequestId: leave.id, reason: 'PEMOTONGAN_CUTI' },
          });
          if (!existingDeduction) {
            await tx.leaveBalanceLedger.create({
              data: {
                userId: leave.userId,
                leaveTypeId: leave.leaveTypeId,
                year: leave.startDate.getUTCFullYear(),
                delta: -leave.workingDays,
                reason: 'PEMOTONGAN_CUTI',
                leaveRequestId: leave.id,
              },
            });
          }
        }

        await tx.leaveApprovalHistory.create({
          data: { leaveRequestId: leave.id, actorId: user.id, action: 'DISETUJUI_HRD', note },
        });
        await tx.notification.create({
          data: {
            userId: leave.userId,
            title: 'Pengajuan Disetujui Final',
            message: `Pengajuan ${leave.requestNumber} telah disetujui final oleh HRD.`,
            link: '/karyawan/riwayat',
          },
        });
        await tx.auditLog.create({
          data: {
            actorId: user.id,
            action: 'LEAVE_APPROVE_FINAL',
            targetType: 'LeaveRequest',
            targetId: leave.id,
            detail: { workingDays: leave.workingDays },
          },
        });
        return { status: 200, leave: updated };
      }

      return { status: 400, error: 'Aksi tidak dikenali.' };
    });

    if ('error' in result) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }
    return NextResponse.json({ leave: result.leave });
  } catch {
    return NextResponse.json({ error: 'Gagal memproses aksi pengajuan.' }, { status: 500 });
  }
}
