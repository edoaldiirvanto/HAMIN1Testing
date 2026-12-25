import { describe, expect, it } from 'vitest';
import { MAX_TOTAL_ATTACHMENT_BYTES, validateAttachmentBatch } from './s3';

describe('s3 attachment validation', () => {
  it('accepts valid PDF/JPG/PNG within 4 MB total', () => {
    const res = validateAttachmentBatch([
      { name: 'surat.pdf', type: 'application/pdf', size: 1024 * 1024 },
      { name: 'foto.jpg', type: 'image/jpeg', size: 1024 * 1024 },
      { name: 'scan.png', type: 'image/png', size: 1024 * 1024 },
    ]);
    expect(res.valid).toBe(true);
  });

  it('rejects unsupported file types', () => {
    const res = validateAttachmentBatch([
      { name: 'script.exe', type: 'application/x-msdownload', size: 1024 },
    ]);
    expect(res.valid).toBe(false);
  });

  it('rejects total size exceeding 4 MB', () => {
    const res = validateAttachmentBatch([
      { name: 'a.pdf', type: 'application/pdf', size: MAX_TOTAL_ATTACHMENT_BYTES },
      { name: 'b.png', type: 'image/png', size: 1 },
    ]);
    expect(res.valid).toBe(false);
  });
});
