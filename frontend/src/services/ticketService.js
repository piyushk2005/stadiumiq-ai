import { validateTicket } from "./geminiService.js";

// Parses a QR payload of the form "ticketId:signature"
export async function checkScannedPayload(payload) {
  const [ticketId, signature] = payload.split(":");
  if (!ticketId || !signature) return { valid: false, reason: "Malformed QR payload" };
  const valid = await validateTicket(ticketId, signature);
  return { valid, ticketId };
}
