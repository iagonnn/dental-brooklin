import Link from "next/link";
import { ReactNode } from "react";

const WHATSAPP = "https://wa.me/5511940186901";

/** Botão pílula dourado (CTA principal) — fiel ao tamanho do template. */
export function CtaButton({
  children = "Agende sua avaliação",
  href = WHATSAPP,
  className = "",
}: {
  children?: ReactNode;
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-[100px] bg-gold px-7 py-3.5 text-[15px] font-semibold text-ink transition-colors hover:bg-gold-dark ${className}`}
    >
      {children}
    </Link>
  );
}

/** Botão pílula escuro (secundário: "Ver todos", redes). */
export function DarkButton({
  children,
  href = "#",
  className = "",
}: {
  children: ReactNode;
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-[100px] bg-ink px-6 py-3 text-[15px] font-medium text-cream transition-opacity hover:opacity-90 ${className}`}
    >
      {children}
    </Link>
  );
}

/** Chip/etiqueta azul (ex.: "FAQ", "Equipe", "Blog"). */
export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-[100px] bg-azul px-4 py-1.5 text-sm font-medium text-ink">
      <span className="opacity-70">✱</span>
      {children}
    </span>
  );
}

/** Largura de conteúdo padrão do template. */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1240px] px-5 md:px-8 ${className}`}>
      {children}
    </div>
  );
}

export { WHATSAPP };
