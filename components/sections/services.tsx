import { Container, Pill, CtaButton } from "@/components/ui";
import { SERVICES } from "@/lib/content";
import { IMG } from "@/lib/images";

export default function Services() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="flex flex-col items-center text-center">
          <Pill>Serviços</Pill>
          <h2 className="mt-5 max-w-[760px] text-[36px] md:text-[52px]">
            Soluções personalizadas para a sua saúde bucal
          </h2>
        </div>

        <div className="mt-14 flex flex-col gap-8">
          {SERVICES.map((s, i) => {
            const reversed = i % 2 === 1;
            const ring = reversed ? "ring-azul" : "ring-gold/60";
            return (
              <div
                key={s.title}
                className={`grid gap-6 overflow-hidden rounded-[28px] p-4 ring-2 md:grid-cols-2 ${ring}`}
              >
                <div
                  className={`overflow-hidden rounded-[20px] ${
                    reversed ? "md:order-2" : ""
                  }`}
                >
                  <img
                    src={IMG[s.img]}
                    alt={s.title}
                    className="h-[300px] w-full object-cover md:h-full"
                  />
                </div>
                <div className="flex flex-col justify-center p-5 md:p-8">
                  <h3 className="text-[28px] md:text-[34px]">{s.title}</h3>
                  <p className="mt-3 max-w-[460px] text-ink-soft">{s.text}</p>
                  <ul className="mt-5 space-y-2.5">
                    {s.items.map((it) => (
                      <li key={it} className="flex items-center gap-3 text-ink">
                        <span className="text-gold">✱</span>
                        {it}
                      </li>
                    ))}
                  </ul>
                  <CtaButton className="mt-7 self-start" />
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
