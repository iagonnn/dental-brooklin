"use client";

import { useState } from "react";
import { Container, Pill } from "@/components/ui";
import { FAQ } from "@/lib/content";
import { IMG } from "@/lib/images";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="grid gap-12 md:grid-cols-[0.85fr_1.15fr]">
          <div>
            <Pill>FAQ</Pill>
            <h2 className="mt-5 text-[36px] md:text-[48px]">
              Dúvidas frequentes, tudo o que você precisa saber
            </h2>
            <div className="mt-8 overflow-hidden rounded-[24px] ring-1 ring-line">
              <img
                src={IMG["NTLgnxqOD5C7ihUn"]}
                alt="Atendimento Dental Brooklin"
                className="h-[280px] w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {FAQ.map((f, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={i}
                  className="rounded-[20px] bg-white/60 ring-1 ring-azul"
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-[17px] font-medium text-ink">{f.q}</span>
                    <span className="text-2xl leading-none text-ink">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="px-6 pb-6 text-ink-soft">{f.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
