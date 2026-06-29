"use client";

import Link from "next/link";
import { useState } from "react";
import Marquee from "./marquee";
import { CtaButton, Container } from "./ui";

const NAV = [
  { label: "Início", href: "/" },
  { label: "Sobre", href: "/about-us" },
  { label: "Serviços", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contato", href: "/contact-us" },
];

const TICKER = [
  "Implantes",
  "Invisalign",
  "Clareamento",
  "Lentes & Facetas",
  "Avaliação",
  "Próteses",
  "Estética Dental",
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50">
      {/* faixa de serviços (ticker) */}
      <div className="bg-azul text-ink">
        <Marquee items={TICKER} speed={28} />
      </div>

      {/* barra de navegação */}
      <div className="bg-cream/95 backdrop-blur border-b border-line">
        <Container className="flex h-[68px] items-center justify-between">
          <Link href="/" className="text-[22px] font-extrabold tracking-tight text-ink">
            Dental Brooklin
          </Link>

          <div className="flex items-center gap-3">
            <CtaButton className="hidden sm:inline-flex" />
            <button
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-azul text-ink"
            >
              <div className="flex flex-col gap-[5px]">
                <span className="block h-[2px] w-5 bg-ink" />
                <span className="block h-[2px] w-5 bg-ink" />
              </div>
            </button>
          </div>
        </Container>
      </div>

      {/* menu overlay */}
      {open && (
        <div className="border-b border-line bg-cream">
          <Container className="flex flex-col py-4">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-3 text-lg font-medium text-ink last:border-0"
              >
                {n.label}
              </Link>
            ))}
            <CtaButton className="mt-4 w-full sm:hidden" />
          </Container>
        </div>
      )}
    </header>
  );
}
