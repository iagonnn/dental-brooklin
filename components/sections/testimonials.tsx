import { Container, Pill } from "@/components/ui";
import { TESTIMONIALS } from "@/lib/content";
import { IMG } from "@/lib/images";

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="flex flex-col items-center text-center">
          <Pill>Depoimentos</Pill>
          <h2 className="mt-5 max-w-[640px] text-[36px] md:text-[52px]">
            O que nossos pacientes dizem
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="flex flex-col rounded-[24px] bg-white/60 p-6 ring-1 ring-line"
            >
              <div className="text-4xl leading-none text-azul">&ldquo;</div>
              <p className="mt-2 flex-1 text-ink-soft">{t.text}</p>
              <div className="mt-5 font-semibold text-ink">{t.name}</div>
              <div className="mt-1 text-gold">★★★★★</div>
              <div className="mt-5 overflow-hidden rounded-[16px]">
                <img
                  src={IMG[t.img]}
                  alt={t.name}
                  className="h-[200px] w-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
