const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || "5514981505034";

export function whatsappUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  if (!WHATSAPP_NUMBER) return `https://wa.me/?text=${encoded}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

export const whatsappMessages = {
  geral: "Olá! Gostaria de conhecer a Uni Connect.",
  visita: "Olá! Gostaria de agendar uma visita à Uni Connect.",
  auditorio: "Olá! Gostaria de saber mais sobre o Auditório Uni para um evento.",
  privativa: "Olá! Tenho interesse na Sala Privativa. Gostaria de mais informações.",
  reuniao: "Olá! Gostaria de reservar uma sala de reunião.",
  coworking: "Olá! Gostaria de saber mais sobre as estações compartilhadas.",
} as const;
