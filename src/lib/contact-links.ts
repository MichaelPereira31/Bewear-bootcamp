import { formatOrderNumber } from "./order-status";

export const getWhatsAppLink = (
  phone: string,
  recipientName: string,
  orderId: string,
) => {
  const digits = phone.replace(/\D/g, "");
  const number = digits.startsWith("55") ? digits : `55${digits}`;
  const message = `Olá, ${recipientName.split(" ")[0]}! Sou consultor da NN Esportes e vou dar sequência ao seu pedido ${formatOrderNumber(orderId)}: frete, forma de pagamento e entrega.`;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
};

export const getMailtoLink = (email: string, orderId: string) =>
  `mailto:${email}?subject=${encodeURIComponent(`Seu pedido ${formatOrderNumber(orderId)} - NN Esportes`)}`;
