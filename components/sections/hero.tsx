import { CtaButton, Container } from "@/components/ui";
import { IMG } from "@/lib/images";

const HERO_IMG = IMG["4oQF2qlQ3UGFtGae"];

export default function Hero() {
  return (
    <section className="relative">
      <div
        className="relative min-h-[86vh] w-full bg-cover bg-center"
        style={{ backgroundImage: `url('${HERO_IMG}')` }}
      >
        {/* leve escurecimento à esquerda p/ legibilidade */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent" />

        <Container className="relative flex min-h-[86vh] flex-col justify-center py-16">
          <div className="max-w-[640px] text-white brk-rise">
            <h1 className="text-[52px] leading-[0.98] sm:text-[68px] md:text-[84px]">
              Sorrisos saudáveis,
              <br />
              cuidado de verdade.
            </h1>
            <p className="mt-6 max-w-[520px] text-[17px] leading-relaxed text-white/90">
              Há mais de 13 anos, pacientes do Brooklin confiam seus sorrisos à
              Dental Brooklin. Implantes, Invisalign, clareamento e estética
              dental por especialistas, com conforto e resultados naturais.
            </p>
            <CtaButton className="mt-8" />
          </div>
        </Container>

        {/* card flutuante: atendimento rápido */}
        <div className="absolute bottom-8 right-5 hidden w-[300px] rounded-3xl bg-black/35 p-5 text-white backdrop-blur-md ring-1 ring-white/15 md:block">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-xl">
              ⚡
            </div>
            <div>
              <div className="text-lg font-semibold">Atendimento rápido</div>
              <div className="text-sm text-white/80">Resposta no mesmo dia</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
