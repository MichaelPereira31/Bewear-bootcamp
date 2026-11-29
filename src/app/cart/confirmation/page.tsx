import { headers } from "next/headers";
import { redirect } from "next/navigation";

import Footer from "@/components/common/footer";
import Header from "@/components/common/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/db";
import { auth } from "@/lib/auth";
import { getCartTotalInCents } from "@/lib/cart";

import CartSummary from "../components/cart-summary";
import { formatAddress } from "../identification/helpers/address";
import FinishOrderButton from "./components/finish-order-button";

const ConfirmationPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user.id) {
    redirect("/authentication");
  }
  const cart = await db.query.cartTable.findFirst({
    where: (cart, { eq }) => eq(cart.userId, session.user.id),
    with: {
      shippingAddress: true,
      items: {
        with: {
          productVariant: {
            with: {
              product: true,
            },
          },
        },
      },
    },
  });
  if (!cart || cart?.items.length === 0) {
    redirect("/");
  }
  const cartTotalInCents = getCartTotalInCents(cart.items);
  if (!cart.shippingAddress) {
    redirect("/cart/identification");
  }
  return (
    <div>
      <Header />
      <div className="mx-auto w-full space-y-4 px-5 lg:max-w-[1024px] lg:gap-8 lg:px-4 lg:py-8">
        <CartSummary
          subtotalInCents={cartTotalInCents}
          totalInCents={cartTotalInCents}
          products={cart.items.map((item) => ({
            id: item.id,
            name: item.productVariant.product.name,
            variantName: item.productVariant.name,
              material: item.material,
            quantity: item.quantity,
            priceInCents: item.productVariant.priceInCents,
            imageUrl: item.productVariant.imageUrl,
          }))}
        />
        <Card className="h-full">
          <CardHeader>
            <CardTitle>Identificação</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
              <Card>
                <CardContent>
                  <p className="text-sm">
                    {formatAddress(cart.shippingAddress)}
                  </p>
                </CardContent>
              </Card>
              <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 md:p-5 lg:p-6">
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 md:h-7 md:w-7">
                    <span className="text-sm text-blue-600 md:text-base">
                      💬
                    </span>
                  </div>
                  <div className="space-y-2 md:space-y-3">
                    <p className="text-sm font-semibold text-blue-900 md:text-base lg:text-lg">
                      Como funciona após o envio do pedido
                    </p>
                    <p className="text-xs leading-relaxed text-blue-800 md:text-sm lg:text-base">
                      Nosso consultor entrará em contato para confirmar seu
                      pedido,
                      <strong> analisar o valor do frete</strong> de acordo com
                      sua localização e <strong>finalizar o pagamento</strong>.
                    </p>
                    <p className="text-xs text-blue-700 italic md:text-sm">
                      Você será contatado em até 24 horas.
                    </p>
                  </div>
                </div>
              </div>

              <FinishOrderButton />
          </CardContent>
        </Card>
      </div>
      <div className="mt-12">
        <Footer />
      </div>
    </div>
  );
};

export default ConfirmationPage;
