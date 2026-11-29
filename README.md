# Alô Delivery — landing page

Landing page do Alô Delivery (Next.js 16, React 19, Tailwind 4, TypeScript).

## Rodando localmente

```bash
npm install
cp .env.example .env   # preencha os valores
npm run dev            # http://localhost:3000
```

Antes de publicar:

```bash
npm run lint
npm run build
```

## Variáveis de ambiente

| Variável | Onde é usada | Observação |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | metadata, Open Graph, sitemap | URL pública da landing |
| `NEXT_PUBLIC_STOREFRONT_URL` | iframe da loja demo no Hero | ex.: `https://alo-delivery.vercel.app` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | botões "Falar no WhatsApp" | só dígitos, com DDI e DDD |
| `ALO_API_URL` | server action `submitLead` | **só servidor** |
| `LANDING_API_KEY` | header `x-landing-key` enviado ao backend | **só servidor**, mesmo valor do backend |

As variáveis `NEXT_PUBLIC_*` entram no bundle do navegador no momento do build:
depois de mudar alguma delas na Vercel, faça um novo deploy.
`ALO_API_URL` e `LANDING_API_KEY` nunca devem ter o prefixo `NEXT_PUBLIC_`.

## Como funciona

- **Demonstração no Hero** (`src/components/DemoPhone.tsx`): mostra um celular desenhado em CSS
  e só carrega o iframe da loja demo (`/demo-hamburgueria?demo=1` ou `/demo-pizzaria?demo=1`)
  depois do `load` da página com o celular perto da tela, ou quando o visitante passa o mouse,
  toca ou foca nele. Se a loja não carregar em 8 s, aparece o link para abrir em nova aba.
  O storefront precisa permitir o domínio da landing no `frame-ancestors`
  (`storefront/vercel.json` no repositório `alo-delivery`).
- **Leads** (`src/lib/actions.ts`): o formulário valida com Zod e envia para
  `${ALO_API_URL}/public/leads`. Se o backend falhar, o visitante vê o erro com o botão de
  WhatsApp; nunca aparece "sucesso" sem o lead ter sido gravado. O campo escondido `website`
  é um honeypot contra robôs.
