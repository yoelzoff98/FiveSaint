/** Resolve sale amounts from the order: the insert-time message can contain a provisional zero. */
export function commercialNotificationMessage(notification: {
  message: string;
  orders?: {total_amount: number} | null;
}) {
  const amount = notification.orders?.total_amount;
  if (amount == null || !Number.isFinite(Number(amount))) return notification.message;
  const formatted = new Intl.NumberFormat("es-AR", {style: "currency", currency: "ARS"}).format(Number(amount));
  return notification.message.replace(/por \$[\d.,]+(?=\s*$|[.!]$)/u, () => `por ${formatted}`);
}
