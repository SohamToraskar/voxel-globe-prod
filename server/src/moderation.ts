/**
 * Community Content Moderation & Auto-Removal Guard for Voxel Globe.
 * - Blocks severe profanity, slurs, threats, harassment, spam links, caps flooding, and char spam.
 * - Defines unified thresholds for downvote auto-removal (-5), report auto-removal (3), and strike cooldowns.
 */

export const AUTO_REMOVE_DOWNVOTE_THRESHOLD = -5;
export const AUTO_REMOVE_REPORT_THRESHOLD = 3;
export const STRIKE_WINDOW_MS = 24 * 60 * 60 * 1000; // 24 hours
export const MAX_STRIKES_PER_DAY = 3;

export const ALLOWED_REPORT_REASONS = new Set([
  'spam',
  'harassment',
  'hate_speech',
  'inappropriate',
  'misinformation',
]);

export interface ModerationCheckResult {
  allowed: boolean;
  reason?: string;
  category?: 'profanity' | 'hate_speech' | 'threat' | 'spam' | 'caps' | 'links';
}

// Whole-word blocked profanity & explicit abuse terms (matched on word boundaries to prevent false positives)
const BLOCKED_WORDS: RegExp[] = [
  /\bf+u+c+k+(?:e+r+|i+n+g+|e+d+|s+)?\b/i,
  /\bm+o+t+h+e+r+f+u+c+k+(?:e+r+|i+n+g+)?\b/i,
  /\bs+h+i+t+(?:t+y+|h+e+a+d+|s+)?\b/i,
  /\bb+i+t+c+h+(?:e+s+|y+|i+n+g+)?\b/i,
  /\ba+s+s+h+o+l+e+s?\b/i,
  /\bb+a+s+t+a+r+d+s?\b/i,
  /\bc+u+n+t+s?\b/i,
  /\bd+i+c+k+h+e+a+d+s?\b/i,
  /\bw+h+o+r+e+s?\b/i,
  /\bs+l+u+t+s?\b/i,
  /\bp+o+r+n+(?:o+g+r+a+p+h+y+)?\b/i,
  /\bn+s+f+w+\b/i,
];

// Severe hate speech, slurs, and self-harm / violence phrases
const SEVERE_PATTERNS: { pattern: RegExp; category: 'hate_speech' | 'threat' }[] = [
  { pattern: /\bn+[i1!]+g+g+[e3a@]+r*s?\b/i, category: 'hate_speech' },
  { pattern: /\bf+[a@]+g+g*[o0]+t+s?\b/i, category: 'hate_speech' },
  { pattern: /\br+[e3]+t+[a@]+r+d+(?:e+d+|s+)?\b/i, category: 'hate_speech' },
  { pattern: /\bk+[i1]+k+[e3]+s?\b/i, category: 'hate_speech' },
  { pattern: /\bch+[i1]+n+k+s?\b/i, category: 'hate_speech' },
  { pattern: /\bsp+[i1]+c+s?\b/i, category: 'hate_speech' },
  { pattern: /\bkill\s+your\s*self\b/i, category: 'threat' },
  { pattern: /\bkys\b/i, category: 'threat' },
  { pattern: /\bgo\s+die\b/i, category: 'threat' },
  { pattern: /\bi\s+will\s+kill\s+you\b/i, category: 'threat' },
  { pattern: /\bdoxx?(?:ing|ed)?\s+you\b/i, category: 'threat' },
];

// Common scam/spam phrases
const SPAM_PHRASES: RegExp[] = [
  /\b(?:free\s+crypto|double\s+your\s+bitcoin|guaranteed\s+profit|dm\s+me\s+on\s+whatsapp|t\.me\/|telegram\s+me|onlyfans\.com|casino\s+bonus)\b/i,
];

/** Normalizes common obfuscations (leetspeak, zero-width chars, punctuation separators) for secondary check. */
function deobfuscate(input: string): string {
  return input
    .normalize('NFKD')
    .replace(/[\u0300-\u036f\u200B-\u200D\uFEFF]/g, '')
    .replace(/[@4]/g, 'a')
    .replace(/[3]/g, 'e')
    .replace(/[1!|]/g, 'i')
    .replace(/[0]/g, 'o')
    .replace(/[$5]/g, 's')
    .replace(/[7]/g, 't')
    .replace(/[*_.~-]+/g, '');
}

export function checkContentModeration(
  fields: { label: string; text: string }[],
  opts?: { allowLinks?: boolean; maxExternalLinks?: number; skipCapsCheck?: boolean }
): ModerationCheckResult {
  const maxLinks = opts?.maxExternalLinks ?? 1;

  for (const field of fields) {
    const raw = (field.text ?? '').trim();
    if (!raw) continue;

    // 1. Check severe hate speech / threats (both raw and deobfuscated)
    const normalized = deobfuscate(raw);
    for (const rule of SEVERE_PATTERNS) {
      if (rule.pattern.test(raw) || rule.pattern.test(normalized)) {
        return {
          allowed: false,
          category: rule.category,
          reason:
            rule.category === 'threat'
              ? 'Your message was blocked because it violates community safety rules against harassment or threats.'
              : 'Your message was blocked by community moderation for hate speech or slurs. Please keep Voxel Globe respectful.',
        };
      }
    }

    // 2. Check profanity (raw and lightly cleaned of asterisk/symbol masking like f*ck)
    const symbolMasked = raw.replace(/([a-zA-Z])[*#$@!]+([a-zA-Z])/g, '$1u$2');
    for (const rx of BLOCKED_WORDS) {
      if (rx.test(raw) || rx.test(symbolMasked)) {
        return {
          allowed: false,
          category: 'profanity',
          reason: `Please keep ${field.label} friendly and respectful — profanity or abusive language is not allowed.`,
        };
      }
    }

    // 3. Spam phrases
    for (const rx of SPAM_PHRASES) {
      if (rx.test(raw)) {
        return {
          allowed: false,
          category: 'spam',
          reason: 'Promotional spam or scam links are not allowed in Voxel Globe communities.',
        };
      }
    }

    // 4. External URL limits (voxelglobe.com / voxelglobe.tech links are always welcome)
    const urls = raw.match(/https?:\/\/[^\s]+/gi) ?? [];
    const externalUrls = urls.filter((u) => !/^https?:\/\/(?:www\.)?voxelglobe\.(?:com|tech)(?:\/|$)/i.test(u));
    if (opts?.allowLinks === false && externalUrls.length > 0) {
      return {
        allowed: false,
        category: 'links',
        reason: `External links are not allowed in ${field.label}.`,
      };
    }
    if (externalUrls.length > maxLinks) {
      return {
        allowed: false,
        category: 'links',
        reason: `Too many external links (${externalUrls.length}). Please keep at most ${maxLinks} external link per post.`,
      };
    }

    // 5. Repeated character spam (e.g. "aaaaaaaaaa" or "!!!!!!!!!!")
    if (/(.)\1{7,}/u.test(raw)) {
      return {
        allowed: false,
        category: 'spam',
        reason: `Please avoid repeated character spam in ${field.label}.`,
      };
    }

    // 6. Excessive ALL-CAPS shouting on longer text
    if (!opts?.skipCapsCheck) {
      const letters = raw.replace(/[^a-zA-Z]/g, '');
      if (letters.length >= 24) {
        const upperCount = letters.replace(/[^A-Z]/g, '').length;
        if (upperCount / letters.length > 0.78) {
          return {
            allowed: false,
            category: 'caps',
            reason: `Please avoid posting in ALL CAPS in ${field.label}.`,
          };
        }
      }
    }
  }

  return { allowed: true };
}
