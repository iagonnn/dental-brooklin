import { Container, Pill } from "@/components/ui";
import { IMG } from "@/lib/images";

const FEATURES = [
  {
    title: "Atendimento sem dor",
    text: "Planos sob medida, pensados para as suas necessidades e objetivos.",
  },
  {
    title: "Atendimento personalizado",
    text: "Equipamentos de última geração para diagnóstico preciso e tratamentos confortáveis.",
  },
  {
    title: "Equipe especialista",
    text: "Dentistas altamente qualificadas, com anos de experiência e foco no paciente.",
  },
  {
    title: "Melhor experiência",
    text: "Procedimentos delicados, ambiente acolhedor e consultas sem estresse.",
  },
];

export default function Why() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="flex flex-col items-center text-center">
          <Pill>Diferenciais</Pill>
          <h2 className="mt-5 max-w-[720px] text-[36px] md:text-[52px]">
            Por que escolher a Dental Brooklin
          </h2>
        </div>

        <div className="mt-14 grid items-stretch gap-6 md:grid-cols-[1fr_1.1fr_1fr]">
          <div className="flex flex-col gap-6">
            {FEATURES.slice(0, 2).map((f) => (
              <div key={f.title} className="flex-1 rounded-[24px] bg-azul/30 p-7 ring-1 ring-line">
                <h3 className="text-[22px]">{f.title}</h3>
                <p className="mt-3 text-ink-soft">{f.text}</p>
              </div>
            ))}
          </div>
          <div className="overflow-hidden rounded-[28px] ring-1 ring-line">
            <img
              src={IMG["XvDsTSNFzzQC1OSu"]}
              alt="Dental Brooklin"
              className="h-full min-h-[320px] w-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-6">
            {FEATURES.slice(2).map((f) => (
              <div key={f.title} className="flex-1 rounded-[24px] bg-azul/30 p-7 ring-1 ring-line">
                <h3 className="text-[22px]">{f.title}</h3>
                <p className="mt-3 text-ink-soft">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
