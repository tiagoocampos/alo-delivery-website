import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { THEME_INIT_SCRIPT } from "@/lib/theme";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const title = "Alô Delivery | Sistema de delivery com cardápio digital e PDV";
const description =
  "Cardápio digital com a cara da sua loja, pedidos no painel em segundos, PDV por mesa e comanda na impressora térmica. Teste grátis por 30 dias.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  // Endereço oficial da página (resolvido com o metadataBase acima).
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Alô Delivery",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

// Dados estruturados para o Google: a empresa e o software online (Brasil todo).
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Alô Delivery",
      url: siteUrl,
      logo: `${siteUrl}/logo.png`,
      founder: {
        "@type": "Person",
        name: "Tiago Campos da Silva",
        sameAs: [
          "https://www.linkedin.com/in/tiagocamposdasilva",
          "https://github.com/tiagoocampos",
        ],
      },
    },
    {
      "@type": "SoftwareApplication",
      name: "Alô Delivery",
      url: siteUrl,
      description,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      areaServed: { "@type": "Country", name: "Brasil" },
      inLanguage: "pt-BR",
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: o script abaixo pode pôr a classe "dark" no
    // <html> antes do React carregar (diferença esperada, só neste elemento).
    <html lang="pt-BR" className={`${inter.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <head>
        {/* Aplica o tema salvo antes de pintar a página: sem flash branco no escuro. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
