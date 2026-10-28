import type { Reservation } from "./reservations";
import { BUSINESS_EMAIL } from "./business";

/*
 * Bookings are handed to the guest's own mail client, addressed to the house.
 * Like the WhatsApp hand-off before it, this needs no mail server or API
 * credentials: the guest presses send and the house has it.
 */

/** "Saturday, 20 September 2026" — shared by the message and the confirmation. */
export const longDate = (date: string) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

/** The booking as the house will read it in their inbox. */
export function reservationMessage(
  reservation: Pick<
    Reservation,
    | "reference"
    | "name"
    | "date"
    | "time"
    | "guests"
    | "phone"
    | "email"
    | "notes"
  >,
) {
  const lines = [
    `NEW RESERVATION — ${reservation.reference}`,
    "",
    `Name: ${reservation.name}`,
    `Date: ${longDate(reservation.date)}`,
    `Time: ${reservation.time}`,
    `Guests: ${reservation.guests}`,
    `Phone: ${reservation.phone}`,
    `Email: ${reservation.email}`,
  ];

  if (reservation.notes) lines.push(`Notes: ${reservation.notes}`);

  return lines.join("\n");
}

/** Ready-to-send mailto link for one booking. */
export function reservationLink(
  reservation: Parameters<typeof reservationMessage>[0],
) {
  const subject = `Reservation ${reservation.reference} — ${reservation.name}, ${reservation.date} ${reservation.time}`;
  return `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(reservationMessage(reservation))}`;
}
