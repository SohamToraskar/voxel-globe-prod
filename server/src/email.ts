import { Resend } from 'resend';

const DEFAULT_FROM = 'Voxel Globe <hello@mail.voxelglobe.com>';
const DEFAULT_REPLY_TO = 'voxelglobe360@gmail.com';
const DEFAULT_APP_URL = 'https://voxelglobe.com';

let cachedClient: Resend | null = null;
let cachedApiKey: string | null = null;

function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return null;
  if (!cachedClient || cachedApiKey !== apiKey) {
    cachedClient = new Resend(apiKey);
    cachedApiKey = apiKey;
  }
  return cachedClient;
}

export function getPublicAppUrl(): string {
  const raw = process.env.PUBLIC_APP_URL?.trim();
  if (raw && /^https?:\/\//i.test(raw)) return raw.replace(/\/+$/, '');
  return DEFAULT_APP_URL;
}

export function isEmailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim());
}

function getFromAddress(): string {
  return process.env.EMAIL_FROM?.trim() || DEFAULT_FROM;
}

function getReplyToAddress(): string {
  return process.env.EMAIL_REPLY_TO?.trim() || DEFAULT_REPLY_TO;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isRetryableStatus(statusCode: number | null | undefined): boolean {
  if (!statusCode) return true; // network/timeout error
  return statusCode === 429 || statusCode >= 500;
}

interface SendTemplateResult {
  ok: boolean;
  id?: string;
  error?: string;
}

async function sendTemplateWithRetry(input: {
  to: string;
  templateId: string;
  variables: Record<string, string | number>;
  idempotencyKey: string;
  fromOverride?: string;
  maxAttempts?: number;
}): Promise<SendTemplateResult> {
  const client = getResendClient();
  if (!client) {
    console.warn('[email] RESEND_API_KEY is not configured; skipping send to', input.to);
    return { ok: false, error: 'Email service not configured' };
  }

  const maxAttempts = input.maxAttempts ?? 3;
  let lastError = 'Unknown email error';

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const { data, error } = await client.emails.send(
        {
          from: input.fromOverride || getFromAddress(),
          to: input.to,
          replyTo: getReplyToAddress(),
          template: {
            id: input.templateId,
            variables: input.variables,
          },
        },
        { idempotencyKey: input.idempotencyKey }
      );

      if (!error && data?.id) {
        console.log(`[email] Sent template=${input.templateId} to=${input.to} id=${data.id}`);
        return { ok: true, id: data.id };
      }

      const errObj = error as { message?: string; statusCode?: number; name?: string } | null;
      lastError = errObj?.message || errObj?.name || 'Resend send failed';
      const status = typeof errObj?.statusCode === 'number' ? errObj.statusCode : undefined;

      // Never retry non-429 4xx client errors (domain mismatch, invalid key, bad variable, etc.)
      if (!isRetryableStatus(status) || attempt === maxAttempts) {
        console.error(`[email] Failed template=${input.templateId} to=${input.to} status=${status ?? 'n/a'}: ${lastError}`);
        return { ok: false, error: lastError };
      }

      const delayMs = status === 429 ? 1000 * attempt : 400 * Math.pow(2, attempt - 1);
      await sleep(delayMs);
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
      if (attempt === maxAttempts) {
        console.error(`[email] Network error sending template=${input.templateId} to=${input.to}: ${lastError}`);
        return { ok: false, error: lastError };
      }
      await sleep(400 * Math.pow(2, attempt - 1));
    }
  }

  return { ok: false, error: lastError };
}

export function sendWelcomeEmail(input: {
  userId: string;
  to: string;
  displayName: string;
  username: string;
  fromOverride?: string;
}): Promise<SendTemplateResult> {
  const templateId = process.env.RESEND_WELCOME_TEMPLATE_ID?.trim() || '06170b84-3aeb-4b9f-ad0d-51761c5b68c3';
  return sendTemplateWithRetry({
    to: input.to,
    templateId,
    variables: {
      DISPLAY_NAME: input.displayName || input.username || 'Explorer',
      USERNAME: input.username || 'explorer',
      APP_URL: getPublicAppUrl(),
    },
    idempotencyKey: `welcome:${input.userId}`,
    fromOverride: input.fromOverride,
    maxAttempts: 2,
  });
}

export function sendPasswordResetEmail(input: {
  attemptKey: string;
  to: string;
  displayName: string;
  resetUrl: string;
  expiresMinutes: number;
  fromOverride?: string;
}): Promise<SendTemplateResult> {
  const templateId = process.env.RESEND_RESET_TEMPLATE_ID?.trim() || '2c4b64d4-53cf-42ea-89e2-54b4133762a6';
  return sendTemplateWithRetry({
    to: input.to,
    templateId,
    variables: {
      DISPLAY_NAME: input.displayName || 'Explorer',
      RESET_URL: input.resetUrl,
      EXPIRES_MINUTES: String(input.expiresMinutes),
    },
    idempotencyKey: `pwreset:${input.attemptKey}`,
    fromOverride: input.fromOverride,
    maxAttempts: 3,
  });
}
