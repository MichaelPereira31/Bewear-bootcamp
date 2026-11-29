import { MinusIcon, PlusIcon, TrashIcon } from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";

import { MIN_QUANTITY } from "@/app/helpers/constantData";
import { formatCentsToBRL } from "@/app/helpers/money";
import { useDecreaseCartProduct } from "@/hooks/mutations/decrease-product-quantity";
import { useIncrementProductQuantity } from "@/hooks/mutations/increase-cart-product-quantity";
import { useRemoveProductFromCart } from "@/hooks/mutations/remove-product-from-cart";
import { getProductImageUrl } from "@/lib/image";
import { getMaterialLabel, Material } from "@/lib/materials";

import { Button } from "../ui/button";

interface CartItemProps {
  id: string;
  productName: string;
  productVariantName: string;
  productVariantId: string;
  productVariantImageUrl: string;
  productVariantPriceInCents: number;
  quantity: number;
  material: string;
}

const CartItem = ({
  id,
  productName,
  productVariantName,
  productVariantId,
  productVariantImageUrl,
  productVariantPriceInCents,
  quantity,
  material,
}: CartItemProps) => {
  const removeProductFromCartMutation = useRemoveProductFromCart(id);
  const decreaseProductQuantityMutation = useDecreaseCartProduct(id);
  const increaseCartProductQuantityMutation =
    useIncrementProductQuantity(id, productVariantId, material as Material);

  const handleRemoveProductFromCart = () => {
    removeProductFromCartMutation.mutate(undefined, {
      onSuccess: () => {
        toast.success("Produto removido do carrinho");
      },
      onError: () => {
        toast.error("Erro ao remover produto do carrinho");
      },
    });
  };

  const handleDecreaseProductQuantity = () => {
    decreaseProductQuantityMutation.mutate(undefined, {
      onError: () => {
        toast.error("Erro ao diminuir quantidade do produto");
      },
    });
  };

  const handleIncreaseProductQuantity = () => {
    increaseCartProductQuantityMutation.mutate(undefined, {
      onError: () => {
        toast.error("Erro ao aumentar quantidade do produto");
      },
    });
  };

  return (
    <div className="flex items-center justify-between gap-2 p-2">
      <div className="flex items-center gap-4">
        <Image
          src={getProductImageUrl(productVariantImageUrl)}
          alt={productVariantName}
          width={78}
          height={78}
          className="rounded-lg"
        />
        <div className="flex flex-col gap-1">
          <p className="text-sm font-semibold">{productName}</p>
          <p className="text-muted-foreground text-xs font-medium">
            {productVariantName} · Tecido: {getMaterialLabel(material)}
          </p>
          <div className="flex w-[100px] items-center justify-between rounded-lg border p-1">
            <Button
              className="h-4 w-4"
              variant="ghost"
              onClick={handleDecreaseProductQuantity}
              disabled={
                quantity <= MIN_QUANTITY ||
                decreaseProductQuantityMutation.isPending
              }
              title={
                quantity <= MIN_QUANTITY
                  ? `Mínimo de ${MIN_QUANTITY} unidades`
                  : undefined
              }
            >
              <MinusIcon />
            </Button>
            <p className="text-xs font-medium">{quantity}</p>
            <Button
              className="h-4 w-4"
              variant="ghost"
              onClick={handleIncreaseProductQuantity}
              disabled={increaseCartProductQuantityMutation.isPending}
            >
              <PlusIcon />
            </Button>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-end justify-center gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={handleRemoveProductFromCart}
        >
          <TrashIcon />
        </Button>
        <p className="text-sm font-bold">
          {formatCentsToBRL(productVariantPriceInCents)}
        </p>
      </div>
    </div>
  );
};

export default CartItem;
