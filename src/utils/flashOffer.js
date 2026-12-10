const STORAGE_KEY = 'ms_flash_offer_15m_end';
const DURATION_MS = 15 * 60 * 1000;

export function startFlashOffer() {
  if (typeof window === 'undefined') return 0;
  const existing = Number(window.localStorage.getItem(STORAGE_KEY) || 0);
  if (existing > Date.now()) return existing;
  const end = Date.now() + DURATION_MS;
  window.localStorage.setItem(STORAGE_KEY, String(end));
  window.dispatchEvent(new Event('ms-flash-offer-updated'));
  return end;
}

export function getFlashOfferRemainingMs() {
  if (typeof window === 'undefined') return 0;
  const end = Number(window.localStorage.getItem(STORAGE_KEY) || 0);
  if (!end) return 0;
  return Math.max(0, end - Date.now());
}

export function formatCountdown(ms) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const mins = String(Math.floor(totalSec / 60)).padStart(2, '0');
  const secs = String(totalSec % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}