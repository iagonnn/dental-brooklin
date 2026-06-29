import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import Why from "@/components/sections/why";
import Team from "@/components/sections/team";
import ContactCta from "@/components/sections/contact-cta";
import { Container, Pill } from "@/components/ui";

export const metadata: Metadata = {
  title: "Sobre | Dental Brooklin",
  description:
    "Conheça a Dental Brooklin: especialistas em implantes, Invisalign e estética dental no Brooklin, com atendimento humano e tecnologia de ponta.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        pill="Sobre"
        title="Conduzido por especialistas, feito para o seu sorriso"
        subtitle="Há mais de 13 anos cuidando dos sorrisos do Brooklin com excelência, tecnologia e atendimento humano."
      />

      <section className="py-20 md:py-28">
        <Container className="grid gap-8 md:grid-cols-2">
          <div className="rounded-[28px] bg-azul/30 p-9 ring-1 ring-line">
            <Pill>Missão</Pill>
            <h2 className="mt-5 text-[30px]">Criando sorrisos, construindo confiança</h2>
            <p className="mt-4 text-ink-soft">
              Oferecer odontologia de excelência com cuidado, precisão e
              inovação, ajudando cada paciente a conquistar um sorriso saudável
              e confiante em um ambiente acolhedor.
            </p>
          </div>
          <div className="rounded-[28px] bg-azul/30 p-9 ring-1 ring-line">
            <Pill>Visão</Pill>
            <h2 className="mt-5 text-[30px]">Referência em cuidado no Brooklin</h2>
            <p className="mt-4 text-ink-soft">
              Ser a clínica odontológica mais confiável do Brooklin,
              transformando sorrisos com tecnologia avançada, atendimento humano
              e compromisso com o seu bem-estar.
            </p>
          </div>
        </Container>
      </section>

      <Why />
      <Team />
      <ContactCta />
    </>
  );
}
