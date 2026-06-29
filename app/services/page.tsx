import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import Services from "@/components/sections/services";
import Process from "@/components/sections/process";
import Faq from "@/components/sections/faq";
import ContactCta from "@/components/sections/contact-cta";

export const metadata: Metadata = {
  title: "Tratamentos | Dental Brooklin",
  description:
    "Implantes, Invisalign, clareamento, lentes, próteses e clínica geral. Conheça os tratamentos da Dental Brooklin no Brooklin, SP.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        pill="Serviços"
        title="Tratamentos modernos, resultados que duram"
        subtitle="Usamos técnicas modernas, materiais de alta qualidade e planos personalizados para entregar resultados naturais e duradouros."
      />
      <Services />
      <Process />
      <Faq />
      <ContactCta />
    </>
  );
}
