import { headers } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

import Header from "@/components/common/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { db } from "@/db";
import { auth } from "@/lib/auth";
import {
  CONTACT_PREFERENCE_LABEL,
  formatOrderNumber,
} from "@/lib/order-status";

interface CheckoutSuccessPageProps {
  searchParams: Promise<{ orderId?: string }>;
}

const CheckoutSuccessPage = async ({
  searchParams,
}: CheckoutSuccessPageProps) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user.id) {
    redirect("/authentication");
  }
  const { orderId } = await searchParams;
  const order = orderId
    ? await db.query.orderTable.findFirst({
        where: (order, { eq, and }) =>
          and(eq(order.id, orderId), eq(order.userId, session.user.id)),
      })
    : undefined;
  if (!order) {
    redirect("/my-orders");
  }

  return (
    <>
      <Header />
      <div className="mx-auto w-full max-w-lg px-5 py-10">
        <Card>
          <CardContent className="space-y-4 text-center">
            <Image
              src="/imagens/illustration.svg"
              alt="Pedido enviado"
              width={240}
              height={240}
              className="mx-auto"
            />
            <h1 className="text-2xl font-semibold">Pedido enviado!</h1>
            <p className="text-muted-foreground text-sm">
              Número do pedido
            </p>
            <p className="font-mono text-lg font-bold">
              {formatOrderNumber(order.id)}
            </p>
            <p className="text-sm font-medium">
              Um consultor entrará em contato em até 24 horas por{" "}
              <strong>
                {CONTACT_PREFERENCE_LABEL[order.contactPreference]}
              </strong>{" "}
              ({order.phone}) para combinar o frete, a forma de pagamento e a
              entrega.
            </p>
            <div className="flex flex-col gap-3 pt-2">
              <Button className="rounded-full" size="lg" asChild>
                <Link href="/my-orders">Ver meus pedidos</Link>
              </Button>
              <Button
                className="rounded-full"
                variant="outline"
                size="lg"
                asChild
              >
                <Link href="/">Voltar para a loja</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default CheckoutSuccessPage;
