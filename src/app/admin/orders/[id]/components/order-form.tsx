"use client";

import { useMutation } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { NumericFormat } from "react-number-format";
import { toast } from "sonner";

import { updateOrderByConsultant } from "@/actions/admin/update-order";
import { PAYMENT_METHODS } from "@/actions/admin/update-order/schema";
import { formatCentsToBRL } from "@/app/helpers/money";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ORDER_STATUS_LABEL,
  ORDER_STATUSES,
  OrderStatus,
} from "@/lib/order-status";

interface OrderFormProps {
  orderId: string;
  subtotalInCents: number;
  defaultValues: {
    status: OrderStatus;
    shippingPriceInCents: number | null;
    paymentMethod: string | null;
    consultantNotes: string | null;
  };
}

const selectClassName =
  "border-input bg-background h-9 w-full rounded-md border px-3 text-sm";

const OrderForm = ({
  orderId,
  subtotalInCents,
  defaultValues,
}: OrderFormProps) => {
  const router = useRouter();
  const [status, setStatus] = useState<OrderStatus>(defaultValues.status);
  const [shippingPriceInCents, setShippingPriceInCents] = useState<
    number | null
  >(defaultValues.shippingPriceInCents);
  const [paymentMethod, setPaymentMethod] = useState(
    defaultValues.paymentMethod ?? "",
  );
  const [consultantNotes, setConsultantNotes] = useState(
    defaultValues.consultantNotes ?? "",
  );

  const mutation = useMutation({
    mutationFn: () =>
      updateOrderByConsultant({
        orderId,
        status,
        shippingPriceInCents,
        paymentMethod: paymentMethod || null,
        consultantNotes: consultantNotes || null,
      }),
    onSuccess: () => {
      toast.success("Pedido atualizado");
      router.refresh();
    },
    onError: () => toast.error("Erro ao atualizar o pedido"),
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Atendimento</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          className="grid gap-4 md:grid-cols-2"
          onSubmit={(event) => {
            event.preventDefault();
            mutation.mutate();
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <select
              id="status"
              className={selectClassName}
              value={status}
              onChange={(event) => setStatus(event.target.value as OrderStatus)}
            >
              {ORDER_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {ORDER_STATUS_LABEL[s]}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="shipping">Frete (vazio = a combinar)</Label>
            <NumericFormat
              id="shipping"
              customInput={Input}
              prefix="R$ "
              decimalSeparator=","
              thousandSeparator="."
              decimalScale={2}
              fixedDecimalScale
              allowNegative={false}
              placeholder="A combinar"
              value={
                shippingPriceInCents === null ? "" : shippingPriceInCents / 100
              }
              onValueChange={({ floatValue }) =>
                setShippingPriceInCents(
                  floatValue === undefined ? null : Math.round(floatValue * 100),
                )
              }
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="payment">Forma de pagamento</Label>
            <select
              id="payment"
              className={selectClassName}
              value={paymentMethod}
              onChange={(event) => setPaymentMethod(event.target.value)}
            >
              <option value="">A combinar</option>
              {PAYMENT_METHODS.map((method) => (
                <option key={method} value={method}>
                  {method}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label>Total do pedido</Label>
            <p className="flex h-9 items-center text-sm font-semibold">
              {formatCentsToBRL(subtotalInCents + (shippingPriceInCents ?? 0))}
              {shippingPriceInCents === null && " (sem frete)"}
            </p>
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="notes">Notas internas do consultor</Label>
            <textarea
              id="notes"
              rows={4}
              className="border-input bg-background w-full rounded-md border p-3 text-sm"
              value={consultantNotes}
              onChange={(event) => setConsultantNotes(event.target.value)}
              placeholder="Ex.: cliente pediu entrega até sexta, prefere PIX..."
            />
          </div>

          <div className="md:col-span-2">
            <Button
              type="submit"
              className="rounded-full"
              disabled={mutation.isPending}
            >
              {mutation.isPending && <Loader2 className="animate-spin" />}
              Salvar
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default OrderForm;
