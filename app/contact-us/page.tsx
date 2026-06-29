import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import ContactCta from "@/components/sections/contact-cta";

export const metadata: Metadata = {
  title: "Contato | Dental Brooklin",
  description:
    "Fale com a Dental Brooklin. Rua Álvaro Rodrigues, 140, Vila Cordeiro, São Paulo. WhatsApp (11) 94018-6901.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        pill="Contato"
        title="Fale com a gente"
        subtitle="Tire suas dúvidas, agende sua avaliação e dê o primeiro passo para um sorriso mais saudável."
      />
      <ContactCta />
    </>
  );
}
