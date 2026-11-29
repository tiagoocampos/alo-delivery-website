"use client";

import { useActionState, useState } from "react";

import { Reveal } from "@/components/Reveal";

import { submitLead, type ContactFormState } from "@/lib/actions";
import { whatsappLink } from "@/lib/site";

const initialContactFormState: ContactFormState = {
  status: "idle",
  message: "",
};

const BUSINESS_TYPES = [
  "Hamburgueria",
  "Pizzaria",
  "Restaurante",
  "Lanchonete",
  "Açaí / Bebidas",
  "Outro",
];

export function ContactSection() {
  const [state, formAction, pending] = useActionState(
    submitLead,
    initialContactFormState
  );

  // Campos controlados: o React limpa o formulário depois de cada envio,
  // e assim o visitante não perde o que digitou se der erro.
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [businessType, setBusinessType] = useState("");

  return (
    <section className="contact section" id="contato">
      <Reveal as="div" className="container contact-grid">
        <div>
          <span className="section-kicker">VAMOS CONVERSAR?</span>

          <h2>
            Seu próximo pedido pode começar <span>agora.</span>
          </h2>

          <p>
            Conte um pouco sobre seu negócio e veja como o Alô Delivery pode
            funcionar para você.
          </p>
        </div>

        {state.status === "success" ? (
          <div className="contact-form contact-success" role="status">
            <strong>Obrigado, {state.name}!</strong>
            <p>{state.message}</p>
            <a
              className="btn btn-primary btn-whatsapp"
              href={whatsappLink(
                `Olá! Sou ${state.name}, do ${state.businessName}. Quero conhecer o Alô Delivery.`
              )}
              target="_blank"
              rel="noopener"
            >
              Falar agora no WhatsApp ↗
            </a>
          </div>
        ) : (
          <form className="contact-form" action={formAction}>
            <label>
              Seu nome
              <input
                required
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Como podemos te chamar?"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </label>

            <label>
              Nome do negócio
              <input
                required
                type="text"
                name="businessName"
                autoComplete="organization"
                placeholder="Ex.: Burger da Serra"
                value={businessName}
                onChange={(event) => setBusinessName(event.target.value)}
              />
            </label>

            <label>
              WhatsApp
              <input
                required
                type="tel"
                name="whatsapp"
                autoComplete="tel"
                placeholder="(54) 99999-9999"
                value={whatsapp}
                onChange={(event) => setWhatsapp(event.target.value)}
              />
            </label>

            <label>
              Tipo de negócio
              <select
                required
                name="businessType"
                value={businessType}
                onChange={(event) => setBusinessType(event.target.value)}
              >
                <option value="">Selecione</option>

                {BUSINESS_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>

            {/* Honeypot: invisível para pessoas, robôs costumam preencher. */}
            <div className="form-honeypot" aria-hidden="true">
              <label>
                Site
                <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
              </label>
            </div>

            <button
              className="btn btn-primary form-submit"
              type="submit"
              disabled={pending}
            >
              {pending ? "Enviando…" : "Falar com um especialista →"}
            </button>

            <div
              className={`form-feedback${state.status === "error" ? " is-error" : ""}`}
              role="status"
            >
              {state.message}
              {state.status === "error" && (
                <a
                  className="btn btn-secondary btn-whatsapp form-whatsapp"
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener"
                >
                  Chamar no WhatsApp ↗
                </a>
              )}
            </div>
          </form>
        )}
      </Reveal>
    </section>
  );
}
