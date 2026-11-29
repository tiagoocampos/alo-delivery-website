"use server";

import { z } from "zod";

// ALO_API_URL e LANDING_API_KEY existem só no servidor (sem prefixo
// NEXT_PUBLIC_), então nunca chegam ao navegador.
const REQUEST_TIMEOUT_MS = 10_000;

const leadSchema = z.object({
  // Mesmos limites do backend (backend/src/schemas/leadSchema.ts): o que passa
  // aqui não pode ser recusado lá com um erro genérico.
  name: z.string().trim().min(2, "Informe seu nome.").max(100, "Nome muito longo."),
  businessName: z.string().trim().min(2, "Informe o nome do negócio.").max(120, "Nome do negócio muito longo."),
  whatsapp: z
    .string()
    .trim()
    .max(20, "Informe um WhatsApp válido.")
    .regex(/^[\d\s()+.-]+$/, "Informe um WhatsApp válido.")
    .refine((value) => value.replace(/\D/g, "").length >= 8, "Informe um WhatsApp válido."),
  businessType: z.string().trim().min(1, "Selecione o tipo de negócio.").max(60),
  // Honeypot: campo escondido que só robôs preenchem. Vai ao backend, que descarta.
  website: z.string().max(200).optional().default(""),
});

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message: string;
  // Devolvidos no sucesso para montar a mensagem pronta do WhatsApp.
  name?: string;
  businessName?: string;
};

const SEND_ERROR_MESSAGE = "Não conseguimos registrar agora. Chame a gente direto no WhatsApp.";

export async function submitLead(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const parsed = leadSchema.safeParse({
    name: formData.get("name"),
    businessName: formData.get("businessName"),
    whatsapp: formData.get("whatsapp"),
    businessType: formData.get("businessType"),
    website: formData.get("website") ?? "",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Verifique os dados informados.",
    };
  }

  const apiUrl = process.env.ALO_API_URL?.replace(/\/+$/, "");
  const apiKey = process.env.LANDING_API_KEY;

  if (!apiUrl || !apiKey) {
    console.error("[lead] ALO_API_URL ou LANDING_API_KEY não configurados.");
    return { status: "error", message: SEND_ERROR_MESSAGE };
  }

  try {
    const response = await fetch(`${apiUrl}/public/leads`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-landing-key": apiKey,
      },
      body: JSON.stringify(parsed.data),
      cache: "no-store",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    if (!response.ok) {
      // Só o status: nome e telefone do lead não vão para o log.
      console.error(`[lead] backend respondeu ${response.status}.`);
      return { status: "error", message: SEND_ERROR_MESSAGE };
    }
  } catch (error) {
    const reason = error instanceof Error ? error.name : "erro desconhecido";
    console.error(`[lead] falha ao chamar o backend (${reason}).`);
    return { status: "error", message: SEND_ERROR_MESSAGE };
  }

  return {
    status: "success",
    message: "Obrigado! Seu interesse foi registrado. Em breve entraremos em contato.",
    name: parsed.data.name,
    businessName: parsed.data.businessName,
  };
}
