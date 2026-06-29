"use client";

import { useState } from "react";
import { CLINIC } from "@/lib/content";

export default function ContactForm() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const texto = `Olá! Meu nome é ${nome}. ${msg}${
      email ? ` (e-mail: ${email})` : ""
    }`;
    window.open(`${CLINIC.whatsapp}?text=${encodeURIComponent(texto)}`, "_blank");
  }

  const field =
    "w-full rounded-[14px] border border-line bg-white/70 px-4 py-3 text-ink outline-none placeholder:text-ink-soft/60 focus:border-ink";

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <div>
        <label className="mb-1.5 block text-sm font-medium text-ink">Nome</label>
        <input
          required
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Digite seu nome"
          className={field}
        />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-ink">E-mail</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Digite seu e-mail"
          className={field}
        />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-ink">Mensagem</label>
        <textarea
          required
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          placeholder="Escreva sua mensagem..."
          rows={4}
          className={field}
        />
      </div>
      <button
        type="submit"
        className="mt-1 rounded-[100px] bg-gold px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-gold-dark"
      >
        Enviar pelo WhatsApp
      </button>
    </form>
  );
}
