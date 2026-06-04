/**
 * AWS S3 presigned URL utility.
 *
 * To enable real presigned URLs, install:
 *   npm install @aws-sdk/client-s3 @aws-sdk/s3-request-presigner
 * and set env vars: FILE_AWS_REGION, FILE_AWS_ACCESS_KEY_ID, FILE_AWS_SECRET_ACCESS_KEY
 *
 * Until then, returns the original URL directly (still accessible for public buckets).
 */

/**
 * Generate a presigned GET URL for an S3 object key/URL.
 * Falls back to the original URL on any error.
 */
export async function getPresignedUrl(key: string): Promise<string> {
  if (!key) return '';
  try {
    // Dynamic import so the app doesn't crash if AWS SDK isn't installed
    const { GetObjectCommand, S3Client } = await import('@aws-sdk/client-s3').catch(() => null as any);
    const { getSignedUrl } = await import('@aws-sdk/s3-request-presigner').catch(() => null as any);

    if (!GetObjectCommand || !getSignedUrl) return key; // SDK not installed → passthrough

    const { FILE_AWS_REGION, FILE_AWS_ACCESS_KEY_ID, FILE_AWS_SECRET_ACCESS_KEY } = process.env;
    if (!FILE_AWS_REGION || !FILE_AWS_ACCESS_KEY_ID || !FILE_AWS_SECRET_ACCESS_KEY) return key;

    const urlObj = new URL(key);
    const bucket = urlObj.hostname.split('.s3')[0];
    const objectKey = decodeURIComponent(urlObj.pathname.substring(1));

    const client = new S3Client({
      region: FILE_AWS_REGION,
      credentials: { accessKeyId: FILE_AWS_ACCESS_KEY_ID, secretAccessKey: FILE_AWS_SECRET_ACCESS_KEY },
    });

    return await getSignedUrl(client, new GetObjectCommand({ Bucket: bucket, Key: objectKey }), { expiresIn: 900 });
  } catch {
    return key; // any error → return original URL
  }
}
