import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Termos e Condições | Dental Brooklin",
  description: "Termos e condições de uso do site da Dental Brooklin.",
};

const SECTIONS: { h: string; p: string }[] = [
  { h: "1. Uso geral", p: "Este site foi criado para oferecer informações gerais sobre os nossos serviços odontológicos, cuidados com a saúde bucal e agendamento de consultas. O conteúdo tem caráter apenas informativo e não substitui uma avaliação profissional. Consulte sempre um dentista qualificado a respeito de qualquer dúvida ou condição." },
  { h: "2. Consultas e serviços", p: "O nosso formulário de agendamento permite que você solicite consultas com praticidade. O envio de uma solicitação não confirma a consulta até que ela seja verificada pela nossa equipe. Preços, ofertas e promoções estão sujeitos a alterações sem aviso prévio." },
  { h: "3. Aviso médico", p: "As informações, orientações e recomendações deste site não substituem o diagnóstico ou o tratamento profissional. Em caso de emergência odontológica, procure imediatamente o seu dentista ou serviço de saúde." },
  { h: "4. Propriedade intelectual", p: "Todo o material exibido neste site é de propriedade da Dental Brooklin ou usado mediante autorização, e está protegido pelas leis de propriedade intelectual e direitos autorais. Qualquer reprodução ou uso comercial sem autorização prévia por escrito é estritamente proibido." },
  { h: "5. Privacidade e coleta de dados", p: "Qualquer informação pessoal coletada por meio dos nossos formulários é tratada conforme a nossa Política de Privacidade. Adotamos medidas razoáveis para proteger as suas informações e não vendemos nem alugamos dados de usuários a terceiros." },
  { h: "6. Responsabilidades do usuário", p: "Ao usar o nosso site, você concorda em fornecer informações precisas, completas e atualizadas. Qualquer uso não autorizado deve ser comunicado imediatamente." },
  { h: "7. Links de terceiros", p: "Este site pode conter links para sites de terceiros, para a sua conveniência. O acesso a links externos é feito por sua conta e risco, e recomendamos que você consulte os respectivos termos e políticas." },
  { h: "8. Limitação de responsabilidade", p: "Na máxima extensão permitida por lei, a Dental Brooklin não se responsabiliza por danos diretos, indiretos ou consequentes decorrentes do uso deste site ou do seu conteúdo." },
  { h: "9. Indenização", p: "Ao usar este site, você concorda em isentar e indenizar a Dental Brooklin de quaisquer reclamações decorrentes do descumprimento destes Termos ou do uso indevido do site." },
  { h: "10. Alterações nos Termos", p: "Podemos atualizar ou revisar estes Termos a qualquer momento, sem aviso prévio. O uso contínuo do site após qualquer atualização indica a sua aceitação dos Termos revisados." },
  { h: "11. Legislação aplicável", p: "Estes Termos são regidos pelas leis do Brasil. Quaisquer disputas ficam sujeitas ao foro da comarca de São Paulo/SP." },
  { h: "12. Informações de contato", p: "Em caso de dúvidas sobre estes Termos e Condições, fale com a gente: contato@dentalbrooklin.com.br" },
];

export default function TermsPage() {
  return (
    <>
      <PageHero pill="Legal" title="Termos e Condições" />
      <section className="py-16 md:py-20">
        <Container className="max-w-[820px]">
          <p className="text-[17px] leading-relaxed text-ink-soft">
            Bem-vindo à Dental Brooklin. Estes Termos e Condições regem o seu
            acesso e o uso do nosso site e de quaisquer serviços relacionados. Ao
            usar o nosso site, você concorda com estes Termos.
          </p>
          <div className="mt-8 space-y-7">
            {SECTIONS.map((s) => (
              <div key={s.h}>
                <h2 className="text-[24px] md:text-[28px]">{s.h}</h2>
                <p className="mt-2 text-[17px] leading-relaxed text-ink-soft">{s.p}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
