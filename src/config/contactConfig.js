export const STUDIO_WHATSAPP_NUMBER =
  import.meta.env.VITE_WHATSAPP_NUMBER || '91XXXXXXXXXX';

export const STUDIO_WHATSAPP_TEXT =
  'Hi Badri, I visited blazebyte.info and would like to discuss a project.';

export const STUDIO_WHATSAPP_URL = `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(STUDIO_WHATSAPP_TEXT)}`;

export const STUDIO_EMAIL = 'blazebytestudio7@gmail.com';
export const LIVE_BOOKING_DEMO_URL =
  'https://blazebyte-booking-preview-badri3012.vercel.app/';
