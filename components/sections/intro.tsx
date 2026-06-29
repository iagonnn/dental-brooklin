import { Container, Pill, CtaButton } from "@/components/ui";
import { STATS } from "@/lib/content";
import { IMG } from "@/lib/images";

export default function Intro() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <Pill>Sobre</Pill>
            <h2 className="mt-5 text-[34px] md:text-[46px]">
              Cuidamos do seu sorriso com odontologia premium no coração do
              Brooklin.
            </h2>
            <p className="mt-5 max-w-[520px] text-[17px] leading-relaxed text-ink-soft">
              Há mais de 13 anos unimos tecnologia avançada e atendimento humano
              para oferecer uma experiência odontológica confortável, segura e
              sem estresse, do diagnóstico ao resultado final.
            </p>
            <CtaButton className="mt-7" />
          </div>
          <div className="overflow-hidden rounded-[28px] ring-1 ring-line">
            <img
              src={IMG["65faYj1N1G0nWtw0"]}
              alt="Atendimento na Dental Brooklin"
              className="h-[380px] w-full object-cover"
            />
          </div>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="relative rounded-[24px] bg-azul/40 p-8 ring-1 ring-line"
            >
              <span className="absolute right-6 top-6 opacity-50">✱</span>
              <div className="text-[52px] font-semibold leading-none text-ink">
                {s.value}
              </div>
              <div className="mt-4 text-ink-soft">{s.label}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
