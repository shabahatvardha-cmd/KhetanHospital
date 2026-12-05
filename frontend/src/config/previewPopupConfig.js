import { clinicInfo } from '../data/navigationData';

/**
 * Manual off switch for the client website preview & activation popup.
 * Set to `false` after the 50% kickoff payment is confirmed to disable
 * the popup, footer trigger, and device preview listeners across all routes.
 */
export const PROJECT_PREVIEW_POPUP_ENABLED = true;

export const PROJECT_NAME = 'Khetan Multi Speciality';

/**
 * Central publication date (YYYY-MM-DD) and fixed 30-day retention window.
 * Updating PREVIEW_PUBLICATION_DATE updates the displayed deadline everywhere.
 */
export const PREVIEW_PUBLICATION_DATE = '2026-12-05';
export const PREVIEW_RETENTION_DAYS = 30;

export function getPreviewDeadlineText() {
  const [year, month, day] = PREVIEW_PUBLICATION_DATE.split('-').map(Number);
  const deadline = new Date(Date.UTC(year, month - 1, day + PREVIEW_RETENTION_DAYS));
  return deadline.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

/**
 * Single centrally configured WhatsApp number (digits only, India country code 91).
 * Uses the project's existing verified WhatsApp helpline if present, otherwise 919670111167.
 */
const existingDigits = (clinicInfo?.phone || '').replace(/[^0-9]/g, '');
export const PREVIEW_WHATSAPP_NUMBER =
  existingDigits.length >= 10
    ? existingDigits.startsWith('91')
      ? existingDigits
      : `91${existingDigits.slice(-10)}`
    : '919670111167';

export function buildWhatsAppHref(message) {
  return `https://wa.me/${PREVIEW_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const ACTIVATE_WHATSAPP_MESSAGE =
  `Hi, I've reviewed the ${PROJECT_NAME} website preview and would like to discuss activating the business website. I understand the kickoff payment is 50% of our agreed project fee. Please share the next steps for the remaining development work and launch. Thank you.`;

export const REQUEST_CHANGES_WHATSAPP_MESSAGE =
  `Hi, I've reviewed the ${PROJECT_NAME} website preview. I'd like to request a few changes before proceeding. The changes I'd like are: `;
