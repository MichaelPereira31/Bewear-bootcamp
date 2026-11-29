import Link from "next/link";
import { notFound } from "next/navigation";

import { formatCentsToBRL } from "@/app/helpers/money";
import Header from "@/components/common/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/db";
import { getMailtoLink, getWhatsAppLink } from "@/lib/contact-links";
import { getMaterialLabel } from "@/lib/materials";
import {
  CONTACT_PREFERENCE_LABEL,
  formatOrderNumber,
} from "@/lib/order-status";
import { requireAdminPage } from "@/lib/require-admin";

import OrderForm from "./components/order-form";

interface AdminOrderPageProps {
  params: Promise<{ id: string }>;
}

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const AdminOrderPage = async ({ params }: AdminOrderPageProps) => {
  await requireAdminPage();
  const { id } = await params;
  if (!UUID_REGEX.test(id)) notFound();

  const order = await db.query.orderTable.findFirst({
    where: (order, { eq }) => eq(order.id, id),
    with: {
      user: true,
      items: {
        with: {
          productVariant: { with: { product: true } },
        },
      },
    },
  });
  if (!order) notFound();

  return (
    <>
      <Header />
      <div className="mx-auto w-full max-w-[1024px] space-y-5 p-5">
        <Link
          href="/admin/orders"
          className="text-muted-foreground text-sm hover:underline"
        >
          ← Voltar para pedidos
        </Link>
        <h1 className="text-xl font-semibold">
          Pedido {formatOrderNumber(order.id)}
        </h1>

        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Cliente</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 text-sm">
              <p className="font-medium">{order.recipientName}</p>
              <p>Telefone: {order.phone}</p>
              <p>E-mail: {order.email}</p>
              <p>CPF/CNPJ: {order.cpfOrCnpj}</p>
              <p>
                Prefere contato por:{" "}
                <strong>
                  {CONTACT_PREFERENCE_LABEL[order.contactPreference]}
                </strong>
              </p>
              <p className="text-muted-foreground text-xs">
                Termo aceito em {order.termsAcceptedAt.toLocaleString("pt-BR")}
              </p>
              <div className="flex flex-wrap gap-2 pt-3">
                <Button size="sm" className="rounded-full" asChild>
                  <a
                    href={getWhatsAppLink(
                      order.phone,
                      order.recipientName,
                      order.id,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Chamar no WhatsApp
                  </a>
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-full"
                  asChild
                >
                  <a href={`tel:${order.phone.replace(/\D/g, "")}`}>Ligar</a>
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-full"
                  asChild
                >
                  <a href={getMailtoLink(order.email, order.id)}>E-mail</a>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Entrega</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 text-sm">
              <p>
                {order.street}, {order.number}
                {order.complement ? ` - ${order.complement}` : ""}
              </p>
              <p>{order.neighborhood}</p>
              <p>
                {order.city}/{order.state} · CEP {order.zipCode}
              </p>
              <p>{order.country}</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Itens</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            {order.items.map((item) => (
              <div key={item.id} className="flex justify-between gap-4">
                <div className="space-y-0.5">
                  <p>
                    {item.productVariant.product.name} ·{" "}
                    {item.productVariant.name} × {item.quantity} (
                    {formatCentsToBRL(item.priceInCents)} un.)
                  </p>
                  {item.material === "a_definir" ? (
                    <p className="text-xs font-semibold text-amber-600">
                      Tecido a definir com o cliente
                    </p>
                  ) : (
                    <p className="text-muted-foreground text-xs">
                      Tecido: {getMaterialLabel(item.material)}
                    </p>
                  )}
                </div>
                <span className="font-semibold">
                  {formatCentsToBRL(item.priceInCents * item.quantity)}
                </span>
              </div>
            ))}
            <div className="flex justify-between border-t pt-2 font-semibold">
              <span>Subtotal</span>
              <span>{formatCentsToBRL(order.totalPriceInCents)}</span>
            </div>
          </CardContent>
        </Card>

        <OrderForm
          orderId={order.id}
          subtotalInCents={order.totalPriceInCents}
          defaultValues={{
            status: order.status,
            shippingPriceInCents: order.shippingPriceInCents,
            paymentMethod: order.paymentMethod,
            consultantNotes: order.consultantNotes,
          }}
        />
      </div>
    </>
  );
};

export default AdminOrderPage;
