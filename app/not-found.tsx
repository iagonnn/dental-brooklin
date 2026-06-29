import Link from "next/link";
import { Container, CtaButton } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center py-24">
      <Container className="flex flex-col items-center text-center">
        <h1 className="text-[80px] leading-none md:text-[120px]">Erro 404</h1>
        <h2 className="mt-4 text-[26px] md:text-[34px]">
          Ops! Página não encontrada.
        </h2>
        <p className="mt-4 max-w-[480px] text-ink-soft">
          A página que você procura não está disponível. Verifique o endereço,
          volte para a página inicial ou fale com a gente.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-[100px] bg-gold px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-gold-dark"
        >
          Voltar ao início
        </Link>
      </Container>
    </section>
  );
}
