// Configuração pública da landing (variáveis NEXT_PUBLIC_ são embutidas no
// bundle do navegador na hora do build). Nada secreto aqui: ALO_API_URL e
// LANDING_API_KEY ficam só em src/lib/actions.ts, no servidor.

export const STOREFRONT_URL = (
  process.env.NEXT_PUBLIC_STOREFRONT_URL ?? "https://alo-delivery.vercel.app"
).replace(/\/+$/, "");

// Número já divulgado publicamente no site; a variável permite trocar sem mexer no código.
export const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "5554999067417").replace(/\D/g, "");

export const DEFAULT_WHATSAPP_TEXT = "Olá! Quero conhecer o Alô Delivery.";

export function whatsappLink(text: string = DEFAULT_WHATSAPP_TEXT): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const DEMO_STORES = [
  { slug: "demo-hamburgueria", label: "Hamburgueria" },
  { slug: "demo-pizzaria", label: "Pizzaria" },
] as const;

export type DemoSlug = (typeof DEMO_STORES)[number]["slug"];

export function demoStoreUrl(slug: DemoSlug): string {
  return `${STOREFRONT_URL}/${slug}?demo=1`;
}
