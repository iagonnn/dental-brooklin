import { Container, Pill } from "@/components/ui";
import { TEAM } from "@/lib/content";
import { IMG } from "@/lib/images";

function Card({ name, role, img }: { name: string; role: string; img: string }) {
  return (
    <div className="w-[300px] shrink-0 overflow-hidden rounded-[24px] bg-white/60 ring-1 ring-azul">
      <img src={IMG[img]} alt={name} className="h-[300px] w-full object-cover" />
      <div className="p-5">
        <div className="text-xl font-semibold text-ink">{name}</div>
        <div className="mt-1 text-sm text-ink-soft">{role}</div>
      </div>
    </div>
  );
}

export default function Team() {
  return (
    <section className="py-20 md:py-28">
      <Container className="flex flex-col items-center text-center">
        <Pill>Equipe</Pill>
        <h2 className="mt-5 text-[36px] md:text-[52px]">Conheça nossa equipe</h2>
      </Container>

      <div className="mt-14 overflow-hidden">
        <div className="brk-marquee-track gap-6" style={{ animationDuration: "45s" }}>
          {[...TEAM, ...TEAM].map((m, i) => (
            <Card key={i} {...m} />
          ))}
        </div>
      </div>
    </section>
  );
}
