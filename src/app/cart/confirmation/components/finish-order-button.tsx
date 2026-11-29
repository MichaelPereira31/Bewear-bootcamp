"use client";

import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useFinishOrder } from "@/hooks/mutations/use-finish-order";
import {
  CONTACT_PREFERENCE_LABEL,
  CONTACT_PREFERENCES,
  ContactPreference,
} from "@/lib/order-status";

const FinishOrderButton = () => {
  const finishOrderMutation = useFinishOrder();
  const router = useRouter();
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [contactPreference, setContactPreference] =
    useState<ContactPreference>("whatsapp");

  const handleFinishOrder = async () => {
    if (!termsAccepted) return;
    try {
      const { orderId } = await finishOrderMutation.mutateAsync({
        termsAccepted: true,
        contactPreference,
      });
      toast.success("Pedido enviado! Aguarde o contato do nosso consultor.");
      router.push(`/checkout/success?orderId=${orderId}`);
    } catch (error) {
      console.error("Error finishing order:", error);
      toast.error("Erro ao enviar o pedido. Tente novamente.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <p className="text-sm font-semibold">Como prefere ser contatado?</p>
        <RadioGroup
          value={contactPreference}
          onValueChange={(value) =>
            setContactPreference(value as ContactPreference)
          }
          className="flex flex-wrap gap-4"
        >
          {CONTACT_PREFERENCES.map((preference) => (
            <div key={preference} className="flex items-center gap-2">
              <RadioGroupItem value={preference} id={`contact-${preference}`} />
              <Label htmlFor={`contact-${preference}`}>
                {CONTACT_PREFERENCE_LABEL[preference]}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 md:p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-5 items-center">
            <input
              id="terms-accepted"
              type="checkbox"
              checked={termsAccepted}
              onChange={(event) => setTermsAccepted(event.target.checked)}
              className="h-4 w-4 cursor-pointer rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label
              htmlFor="terms-accepted"
              className="cursor-pointer text-sm font-medium text-gray-900"
            >
              Aceito os termos e condições
            </label>
            <p className="text-xs leading-relaxed text-gray-600">
              Estou ciente de que <strong>este pedido não é um pagamento</strong>.
              Um consultor entrará em contato para confirmar o pedido, calcular o{" "}
              <strong>valor do frete</strong> pela minha localização e combinar a{" "}
              <strong>forma de pagamento e a entrega</strong>.
            </p>
          </div>
        </div>
      </div>

      <Button
        className="w-full rounded-full"
        size="lg"
        onClick={handleFinishOrder}
        disabled={!termsAccepted || finishOrderMutation.isPending}
      >
        {finishOrderMutation.isPending && (
          <Loader2 className="h-4 w-4 animate-spin" />
        )}
        Enviar pedido
      </Button>
    </div>
  );
};

export default FinishOrderButton;
