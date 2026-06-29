import Link from "next/link";
import { Container, WHATSAPP } from "./ui";

const MENU = [
  { label: "Início", href: "/" },
  { label: "Sobre", href: "/about-us" },
  { label: "Serviços", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contato", href: "/contact-us" },
];

const SOCIAL = [
  { label: "Instagram", href: "https://www.instagram.com/dental_brooklin/" },
  { label: "WhatsApp", href: WHATSAPP },
];

export default function Footer() {
  return (
    <footer className="bg-cream pb-8 pt-4">
      <Container>
        <div className="rounded-[28px] bg-white/60 px-8 py-12 ring-1 ring-line">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
            <div className="text-[44px] font-extrabold leading-none tracking-tight text-ink md:text-[64px]">
              Dental Brooklin
            </div>

            <div>
              <h4 className="mb-4 text-lg font-semibold text-ink">Menu</h4>
              <ul className="space-y-3">
                {MENU.map((m) => (
                  <li key={m.href}>
                    <Link href={m.href} className="text-ink-soft hover:text-ink">
                      {m.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-lg font-semibold text-ink">Redes Sociais</h4>
              <ul className="space-y-3">
                {SOCIAL.map((s) => (
                  <li key={s.label}>
                    <Link href={s.href} className="text-ink-soft hover:text-ink">
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between">
            <span>© Dental Brooklin 2026. Todos os direitos reservados. Feito pela Anunsee</span>
            <Link href="/legal-pages/terms-conditions" className="hover:text-ink">
              Termos e Condições
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
