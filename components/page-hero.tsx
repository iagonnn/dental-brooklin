import { Container, Pill } from "@/components/ui";

/** Cabeçalho padrão das páginas internas (pílula + título + subtítulo). */
export default function PageHero({
  pill,
  title,
  subtitle,
}: {
  pill: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="border-b border-line py-16 md:py-20">
      <Container className="flex flex-col items-center text-center">
        <Pill>{pill}</Pill>
        <h1 className="mt-5 max-w-[820px] text-[40px] leading-[1.02] md:text-[64px]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-[600px] text-[17px] text-ink-soft">{subtitle}</p>
        )}
      </Container>
    </section>
  );
}
