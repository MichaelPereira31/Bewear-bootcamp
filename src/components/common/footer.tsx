import Image from "next/image";
import Link from "next/link";

import { MIN_QUANTITY } from "@/app/helpers/constantData";

const Footer = () => {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <div className="inline-flex rounded-lg bg-white px-3 py-2">
            <Image
              src="/imagens/logo.png"
              alt="NN Esportes"
              width={148}
              height={85}
              className="h-8 w-auto"
            />
          </div>
          <p className="max-w-sm text-sm text-white/70">
            Uniformes, roupas e equipamentos esportivos personalizados para
            times, escolinhas, academias e empresas.
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-highlight text-xs font-bold tracking-[0.2em] uppercase">
            Loja
          </p>
          <ul className="space-y-2 text-sm text-white/80">
            <li>
              <Link href="/#produtos" className="hover:text-white">
                Produtos
              </Link>
            </li>
            <li>
              <Link href="/#categorias" className="hover:text-white">
                Categorias
              </Link>
            </li>
            <li>
              <Link href="/#como-funciona" className="hover:text-white">
                Como funciona
              </Link>
            </li>
            <li>
              <Link href="/my-orders" className="hover:text-white">
                Meus pedidos
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <p className="text-highlight text-xs font-bold tracking-[0.2em] uppercase">
            Como compramos juntos
          </p>
          <ul className="space-y-2 text-sm text-white/80">
            <li>Mínimo de {MIN_QUANTITY} peças por item</li>
            <li>Frete calculado pelo consultor</li>
            <li>Pagamento combinado no atendimento</li>
            <li>Retorno em até 24 horas</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-5 py-5 text-xs text-white/50 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} NN Esportes. Todos os direitos reservados.</p>
          <p>Fotos ilustrativas: Unsplash.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
