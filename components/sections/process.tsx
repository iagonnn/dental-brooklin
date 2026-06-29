import { Container, Pill } from "@/components/ui";
import { PROCESS } from "@/lib/content";
import { IMG } from "@/lib/images";

export default function Process() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr]">
          <div className="md:sticky md:top-32 md:self-start">
            <Pill>Nosso processo</Pill>
            <h2 className="mt-5 text-[36px] md:text-[52px]">
              Nosso atendimento é simples, cuidadoso e sob medida.
            </h2>
            <p className="mt-5 max-w-[420px] text-ink-soft">
              Do primeiro contato ao resultado final, conduzimos cada etapa com
              clareza, conforto e atenção total a você.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            {PROCESS.map((p) => (
              <div
                key={p.step}
                className="rounded-[28px] bg-azul/30 p-6 ring-1 ring-line md:p-8"
              >
                <div className="flex items-center justify-between">
                  <Pill>{p.step}</Pill>
                  <span className="opacity-50">✱</span>
                </div>
                <h3 className="mt-5 text-[26px] md:text-[30px]">{p.title}</h3>
                <p className="mt-3 text-ink-soft">{p.text}</p>
                <div className="mt-6 overflow-hidden rounded-[18px]">
                  <img
                    src={IMG[p.img]}
                    alt={p.title}
                    className="h-[240px] w-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
