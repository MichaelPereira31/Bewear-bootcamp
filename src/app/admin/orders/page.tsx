import { desc, eq } from "drizzle-orm";
import Link from "next/link";

import { formatCentsToBRL } from "@/app/helpers/money";
import Header from "@/components/common/header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { db } from "@/db";
import { orderTable } from "@/db/schema";
import {
  CONTACT_PREFERENCE_LABEL,
  formatOrderNumber,
  ORDER_STATUS_LABEL,
  ORDER_STATUS_VARIANT,
  ORDER_STATUSES,
  OrderStatus,
} from "@/lib/order-status";
import { requireAdminPage } from "@/lib/require-admin";

const DAY_IN_MS = 24 * 60 * 60 * 1000;

interface AdminOrdersPageProps {
  searchParams: Promise<{ status?: string }>;
}

const AdminOrdersPage = async ({ searchParams }: AdminOrdersPageProps) => {
  await requireAdminPage();
  const { status } = await searchParams;
  const statusFilter = ORDER_STATUSES.includes(status as OrderStatus)
    ? (status as OrderStatus)
    : undefined;

  const orders = await db.query.orderTable.findMany({
    where: statusFilter ? eq(orderTable.status, statusFilter) : undefined,
    orderBy: desc(orderTable.createdAt),
    with: { items: true },
  });
  const now = Date.now();

  return (
    <>
      <Header />
      <div className="mx-auto w-full max-w-[1024px] space-y-5 p-5">
        <h1 className="text-xl font-semibold">Painel do consultor · Pedidos</h1>

        <div className="flex flex-wrap gap-2">
          <Link href="/admin/orders">
            <Badge variant={statusFilter ? "outline" : "default"}>Todos</Badge>
          </Link>
          {ORDER_STATUSES.map((s) => (
            <Link key={s} href={`/admin/orders?status=${s}`}>
              <Badge variant={statusFilter === s ? "default" : "outline"}>
                {ORDER_STATUS_LABEL[s]}
              </Badge>
            </Link>
          ))}
        </div>

        {orders.length === 0 && (
          <p className="text-muted-foreground text-sm">
            Nenhum pedido encontrado.
          </p>
        )}

        <div className="space-y-3">
          {orders.map((order) => {
            const late =
              order.status === "awaiting_contact" &&
              now - order.createdAt.getTime() > DAY_IN_MS;
            const units = order.items.reduce((acc, i) => acc + i.quantity, 0);
            return (
              <Link
                key={order.id}
                href={`/admin/orders/${order.id}`}
                className="block"
              >
                <Card
                  className={`hover:border-primary transition-colors ${
                    late ? "border-red-400" : ""
                  }`}
                >
                  <CardContent className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-bold">
                          {formatOrderNumber(order.id)}
                        </span>
                        <Badge variant={ORDER_STATUS_VARIANT[order.status]}>
                          {ORDER_STATUS_LABEL[order.status]}
                        </Badge>
                        {late && (
                          <Badge variant="destructive">
                            Sem contato há +24h
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm font-medium">
                        {order.recipientName} · {order.phone} ·{" "}
                        {CONTACT_PREFERENCE_LABEL[order.contactPreference]}
                      </p>
                      <p className="text-muted-foreground text-xs">
                        {order.city}/{order.state} ·{" "}
                        {order.createdAt.toLocaleString("pt-BR")}
                      </p>
                    </div>
                    <div className="text-left md:text-right">
                      <p className="text-sm font-bold">
                        {formatCentsToBRL(order.totalPriceInCents)}
                      </p>
                      <p className="text-muted-foreground text-xs">
                        {units} unidades
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default AdminOrdersPage;
