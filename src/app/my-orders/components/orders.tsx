"use client";

import Image from "next/image";
import Link from "next/link";

import { formatCentsToBRL } from "@/app/helpers/money";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getProductImageUrl } from "@/lib/image";
import { getMaterialLabel } from "@/lib/materials";
import {
  formatOrderNumber,
  ORDER_STATUS_LABEL,
  ORDER_STATUS_VARIANT,
  OrderStatus,
} from "@/lib/order-status";

const STATUS_HINT: Partial<Record<OrderStatus, string>> = {
  awaiting_contact:
    "Nosso consultor entrará em contato em até 24h para combinar frete, pagamento e entrega.",
  in_service: "Um consultor está cuidando do seu pedido.",
  awaiting_payment: "Aguardando a confirmação do pagamento combinado.",
};

interface OrdersProps {
  orders: Array<{
    id: string;
    totalPriceInCents: number;
    shippingPriceInCents: number | null;
    paymentMethod: string | null;
    status: OrderStatus;
    createdAt: Date;
    items: Array<{
      id: string;
      imageUrl: string;
      productName: string;
      productVariantName: string;
      material: string;
      priceInCents: number;
      quantity: number;
    }>;
  }>;
}

const Orders = ({ orders }: OrdersProps) => {
  if (orders.length === 0) {
    return (
      <Card>
        <CardContent className="space-y-4 py-10 text-center">
          <p className="font-medium">Você ainda não fez nenhum pedido.</p>
          <Button className="rounded-full" asChild>
            <Link href="/">Ver produtos</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-5">
      {orders.map((order) => {
        const shippingDefined = order.shippingPriceInCents !== null;
        const totalInCents =
          order.totalPriceInCents + (order.shippingPriceInCents ?? 0);
        return (
          <Card key={order.id}>
            <CardContent>
              <Accordion type="single" collapsible>
                <AccordionItem value={order.id}>
                  <AccordionTrigger>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <Badge variant={ORDER_STATUS_VARIANT[order.status]}>
                          {ORDER_STATUS_LABEL[order.status]}
                        </Badge>
                        <span className="font-mono text-xs">
                          {formatOrderNumber(order.id)}
                        </span>
                      </div>
                      <p>
                        Pedido feito em{" "}
                        {new Date(order.createdAt).toLocaleDateString("pt-BR")}{" "}
                        às{" "}
                        {new Date(order.createdAt).toLocaleTimeString("pt-BR", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    {STATUS_HINT[order.status] && (
                      <p className="mb-4 rounded-lg bg-blue-50 p-3 text-xs text-blue-800">
                        {STATUS_HINT[order.status]}
                      </p>
                    )}
                    <div className="space-y-3">
                      {order.items.map((product) => (
                        <div
                          className="flex items-center justify-between"
                          key={product.id}
                        >
                          <div className="flex items-center gap-4">
                            <Image
                              src={
                                getProductImageUrl(product.imageUrl)
                              }
                              alt={product.productName}
                              width={78}
                              height={78}
                              className="rounded-lg"
                            />
                            <div className="flex flex-col gap-1">
                              <p className="text-sm font-semibold">
                                {product.productName}
                              </p>
                              <p className="text-muted-foreground text-xs font-medium">
                                {product.productVariantName} x{" "}
                                {product.quantity}
                              </p>
                              <p className="text-muted-foreground text-xs">
                                Tecido: {getMaterialLabel(product.material)}
                              </p>
                            </div>
                          </div>
                          <p className="text-sm font-bold">
                            {formatCentsToBRL(
                              product.priceInCents * product.quantity,
                            )}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="py-5">
                      <Separator />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <p className="text-sm">Subtotal</p>
                        <p className="text-muted-foreground text-sm font-medium">
                          {formatCentsToBRL(order.totalPriceInCents)}
                        </p>
                      </div>
                      <div className="flex justify-between">
                        <p className="text-sm">Frete</p>
                        <p className="text-muted-foreground text-sm font-medium">
                          {shippingDefined
                            ? formatCentsToBRL(order.shippingPriceInCents!)
                            : "A combinar"}
                        </p>
                      </div>
                      <div className="flex justify-between">
                        <p className="text-sm">Pagamento</p>
                        <p className="text-muted-foreground text-sm font-medium">
                          {order.paymentMethod ?? "A combinar"}
                        </p>
                      </div>
                      <div className="flex justify-between">
                        <p className="text-sm">
                          {shippingDefined ? "Total" : "Total estimado"}
                        </p>
                        <p className="text-sm font-semibold">
                          {formatCentsToBRL(totalInCents)}
                        </p>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default Orders;
