import { BUSINESS_PHONE, BUSINESS_PHONE_DISPLAY } from "./business";

/*
 * The house WhatsApp line, used for general chat only — reservations go by
 * email (see lib/reservation-mail.ts). The number lives here alone so the float
 * button, the footer and the contact page cannot drift apart.
 */

/** Digits only — wa.me wants E.164 without the leading plus. */
export const WHATSAPP_NUMBER = BUSINESS_PHONE;

/** The same line, formatted for reading. */
export const WHATSAPP_DISPLAY = BUSINESS_PHONE_DISPLAY;

/** Opening line for the float button, where there is no booking to quote. */
export const WHATSAPP_GREETING =
  "Hello AVANTI — I would like to book a table.";

/** wa.me opens the app on a phone and WhatsApp Web on a desktop. */
export function whatsappLink(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
