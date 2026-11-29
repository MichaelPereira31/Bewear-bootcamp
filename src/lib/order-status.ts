export const ORDER_STATUSES = [
  "awaiting_contact",
  "in_service",
  "awaiting_payment",
  "paid",
  "shipped",
  "delivered",
  "canceled",
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const ORDER_STATUS_LABEL: Record<OrderStatus, string> = {
  awaiting_contact: "Aguardando contato",
  in_service: "Em atendimento",
  awaiting_payment: "Aguardando pagamento",
  paid: "Pago",
  shipped: "Enviado",
  delivered: "Entregue",
  canceled: "Cancelado",
};

export const ORDER_STATUS_VARIANT: Record<
  OrderStatus,
  "default" | "secondary" | "destructive" | "outline"
> = {
  awaiting_contact: "outline",
  in_service: "secondary",
  awaiting_payment: "secondary",
  paid: "default",
  shipped: "default",
  delivered: "default",
  canceled: "destructive",
};

export const CONTACT_PREFERENCES = ["whatsapp", "phone", "email"] as const;
export type ContactPreference = (typeof CONTACT_PREFERENCES)[number];

export const CONTACT_PREFERENCE_LABEL: Record<ContactPreference, string> = {
  whatsapp: "WhatsApp",
  phone: "Ligação",
  email: "E-mail",
};

export const formatOrderNumber = (id: string) =>
  `#${id.slice(0, 8).toUpperCase()}`;
