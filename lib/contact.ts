/** The owner's WhatsApp: where quote lists are sent. International format, digits only (wa.me needs it so). */
export const WHATSAPP = {
  number: "56988186974",
  display: "+56 9 8818 6974",
};

/** Opens a chat with the owner; with text, the message arrives already written (the person only taps send). */
export function whatsappUrl(text?: string): string {
  const base = `https://wa.me/${WHATSAPP.number}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
