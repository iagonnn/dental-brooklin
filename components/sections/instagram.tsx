import { Container, Pill, DarkButton } from "@/components/ui";
import { INSTAGRAM, CLINIC } from "@/lib/content";
import { IMG } from "@/lib/images";

export default function Instagram() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="flex flex-col items-center text-center">
          <Pill>Instagram</Pill>
          <h2 className="mt-5 max-w-[680px] text-[36px] md:text-[52px]">
            Acompanhe a Dental Brooklin no Instagram
          </h2>
          <DarkButton href={CLINIC.instagram} className="mt-7">
            @dental_brooklin
          </DarkButton>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-6">
          {INSTAGRAM.map((id, i) => (
            <a
              key={i}
              href={CLINIC.instagram}
              className="aspect-square overflow-hidden rounded-[18px] ring-1 ring-line"
            >
              <img
                src={IMG[id]}
                alt="Dental Brooklin no Instagram"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
              />
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
