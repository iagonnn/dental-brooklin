import { Container, CtaButton } from "@/components/ui";
import { CLINIC } from "@/lib/content";
import { IMG } from "@/lib/images";
import ContactForm from "@/components/contact-form";

const DAYS = [
  ["Segunda", CLINIC.hours],
  ["Terça", CLINIC.hours],
  ["Quarta", CLINIC.hours],
  ["Quinta", CLINIC.hours],
  ["Sexta", CLINIC.hours],
  ["Sábado", "Fechado"],
  ["Domingo", "Fechado"],
];

export default function ContactCta() {
  return (
    <section className="py-12 md:py-16">
      <Container>
        {/* faixa de CTA */}
        <div className="grid items-center gap-8 rounded-[32px] bg-azul/50 p-8 md:grid-cols-[1fr_auto_1fr] md:p-12">
          <div className="hidden justify-start md:flex">
            <img
              src={IMG["XvDsTSNFzzQC1OSu"]}
              alt=""
              className="h-[200px] w-[170px] rotate-[-6deg] rounded-[20px] object-cover"
            />
          </div>
          <div className="text-center">
            <h2 className="text-[34px] md:text-[44px]">
              Agende sua próxima consulta hoje
            </h2>
            <p className="mx-auto mt-4 max-w-[440px] text-ink-soft">
              Atendimento humano, tecnologia de ponta e o cuidado que o seu
              sorriso merece. Dê o primeiro passo hoje mesmo.
            </p>
            <CtaButton className="mt-7" />
          </div>
          <div className="hidden justify-end md:flex">
            <img
              src={IMG["bRAh1sbadmCrfYXa"]}
              alt=""
              className="h-[200px] w-[170px] rotate-[6deg] rounded-[20px] object-cover"
            />
          </div>
        </div>

        {/* cartões de contato */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            ["E-mail", CLINIC.email],
            ["Telefone", CLINIC.phone],
            ["Endereço", CLINIC.address],
          ].map(([t, v]) => (
            <div key={t} className="rounded-[24px] bg-white/60 p-7 ring-1 ring-line">
              <div className="text-xl font-semibold text-ink">{t}</div>
              <div className="mt-3 text-ink-soft">{v}</div>
            </div>
          ))}
        </div>

        {/* horário + formulário */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-[24px] bg-white/60 p-7 ring-1 ring-line">
            <h3 className="text-[24px]">Horário de Atendimento</h3>
            <ul className="mt-5 divide-y divide-line">
              {DAYS.map(([d, h]) => (
                <li key={d} className="flex items-center justify-between py-3">
                  <span className="flex items-center gap-2 text-ink">
                    <span className="text-azul">●</span> {d}
                  </span>
                  <span className="text-ink-soft">{h}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[24px] bg-white/60 p-7 ring-1 ring-line">
            <h3 className="text-[24px]">Fale Conosco</h3>
            <p className="mt-2 text-ink-soft">
              Preencha o formulário e retornamos o seu contato.
            </p>
            <div className="mt-5">
              <ContactForm />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
