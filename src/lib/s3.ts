import { GetObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3';

export const ALLOWED_MIME_TYPES = ['application/pdf', 'image/jpeg', 'image/png'] as const;
export const MAX_TOTAL_ATTACHMENT_BYTES = 4 * 1024 * 1024; // 4 MB

export function validateAttachmentBatch(
  files: Array<{ type: string; size: number; name: string }>,
): { valid: true } | { valid: false; error: string } {
  let total = 0;
  for (const f of files) {
    if (!ALLOWED_MIME_TYPES.includes(f.type as (typeof ALLOWED_MIME_TYPES)[number])) {
      return {
        valid: false,
        error: `Format berkas "${f.name}" tidak didukung. Hanya PDF, JPG, atau PNG yang diperbolehkan.`,
      };
    }
    total += f.size;
  }
  if (total > MAX_TOTAL_ATTACHMENT_BYTES) {
    return {
      valid: false,
      error: 'Total ukuran dokumen pendukung melebihi batas maksimal 4 MB.',
    };
  }
  return { valid: true };
}

function getS3Client(): { client: S3Client; bucket: string } {
  const bucket = process.env.S3_BUCKET;
  const region = process.env.AWS_REGION ?? 'ap-southeast-1';
  const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
  const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;
  // Neon Object Storage exposes its endpoint using the AWS-standard variable.
  const endpoint = process.env.AWS_ENDPOINT_URL_S3 ?? process.env.AWS_ENDPOINT;

  if (!bucket || !accessKeyId || !secretAccessKey || !endpoint) {
    throw new Error('Konfigurasi Neon Object Storage belum lengkap (S3_BUCKET, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_ENDPOINT_URL_S3).');
  }

  const client = new S3Client({
    region,
    endpoint,
    forcePathStyle: true,
    credentials: { accessKeyId, secretAccessKey },
  });

  return { client, bucket };
}

export async function uploadPrivateObject(
  key: string,
  body: Buffer,
  contentType: string,
): Promise<void> {
  const { client, bucket } = getS3Client();
  await client.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: body,
      ContentType: contentType,
    }),
  );
}

export async function getPrivateObject(key: string): Promise<Uint8Array> {
  const { client, bucket } = getS3Client();
  const res = await client.send(
    new GetObjectCommand({
      Bucket: bucket,
      Key: key,
    }),
  );
  if (!res.Body) {
    throw new Error('Objek lampiran kosong.');
  }
  return res.Body.transformToByteArray();
}
